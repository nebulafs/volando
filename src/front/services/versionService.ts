import { AppThunk } from '../store';
import { getVersion } from '../api/health';
import { setVersionOutdated, setVersionUpToDate } from '../features/app/appSlice';

export const checkVersion = (): AppThunk => async (dispatch) => {
  try {
    const versionInfo = await getVersion();
    const currentVersion = await window.api.getAppVersion();
    
    // Compare versions to see if update is required
    if (isVersionOutdated(currentVersion, versionInfo.minRequiredVersion)) {
      dispatch(setVersionOutdated(versionInfo.minRequiredVersion));
    } else {
      dispatch(setVersionUpToDate());
    }
  } catch (error) {
    console.error('Error checking version:', error);
    // If we can't check the version, assume it's okay to not break the app
    dispatch(setVersionUpToDate());
  }
};

// Helper function to compare versions
const isVersionOutdated = (currentVersion: string, minRequiredVersion: string): boolean => {
  try {
    // Split version strings into arrays of numbers
    const currentParts = currentVersion.split('.').map(Number);
    const requiredParts = minRequiredVersion.split('.').map(Number);
    
    // Compare major version
    if (currentParts[0] < requiredParts[0]) return true;
    if (currentParts[0] > requiredParts[0]) return false;
    
    // Compare minor version
    if (currentParts[1] < requiredParts[1]) return true;
    if (currentParts[1] > requiredParts[1]) return false;
    
    // Compare patch version
    if (currentParts[2] < requiredParts[2]) return true;
    
    return false;
  } catch (error) {
    console.error('Error comparing versions:', error);
    return false; // If there's an error parsing version, assume it's not outdated
  }
};