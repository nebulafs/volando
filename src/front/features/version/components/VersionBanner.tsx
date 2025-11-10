import { Alert, AlertIcon, AlertTitle, AlertDescription, Button, Flex } from '@chakra-ui/react';
import { useAppSelector } from '@/front/store';
import { selectIsVersionOutdated, selectRequiredVersion } from '@/front/features/app/appSlice';
import { DOWNLOAD_URL } from '@/front/config';

export const VersionBanner = () => {
  const isVersionOutdated = useAppSelector(selectIsVersionOutdated);
  const requiredVersion = useAppSelector(selectRequiredVersion);

  if (!isVersionOutdated) {
    return null;
  }

  return (
    <Alert status="error" variant="solid">
      <AlertIcon />
      <Flex direction="column" flex="1">
        <AlertTitle>Outdated Client Version</AlertTitle>
        <AlertDescription>
          Your client version is outdated. Please update to version {requiredVersion} or later to continue using the application.
        </AlertDescription>
      </Flex>
      <Button
        ml={4}
        colorScheme="red"
        onClick={() => {
          window.open(DOWNLOAD_URL, '_blank');
        }}
      >
        Download Update
      </Button>
    </Alert>
  );
};