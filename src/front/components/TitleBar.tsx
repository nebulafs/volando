import { useEffect } from 'react';
import { Box, HStack, IconButton, useColorMode } from '@chakra-ui/react';
import { MinusIcon, CloseIcon } from '@chakra-ui/icons';

export const TitleBar = () => {
  const { colorMode } = useColorMode();

  // Prevent dragging by default on all elements in the title bar
  useEffect(() => {
    const titleBarElements = document.querySelectorAll(
      '.title-bar, .title-bar *:not(.draggable)'
    );
    titleBarElements.forEach((el) => {
      (el as HTMLElement).style.webkitUserSelect = 'none';
      (el as HTMLElement).style.webkitAppRegion = 'no-drag';
    });

    // Allow dragging only for the title bar background area
    const titleBarBackground = document.querySelector('.title-bar-background');
    if (titleBarBackground) {
      (titleBarBackground as HTMLElement).style.webkitAppRegion = 'drag';
    }
  }, []);

  const handleMinimize = () => {
    window.api.windowMinimize();
  };

  const handleMaximize = () => {
    window.api.windowMaximize();
  };

  const handleClose = () => {
    window.api.windowClose();
  };

  return (
    <Box
      className="title-bar"
      height="32px"
      bg={colorMode === 'dark' ? 'gray.700' : 'gray.200'}
      display="flex"
      alignItems="center"
      px={2}
      position="relative"
      zIndex={9999}
      borderBottom="1px solid"
      borderColor={colorMode === 'dark' ? 'gray.600' : 'gray.300'}
    >
      <Box
        className="title-bar-background draggable"
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
      />

      <Box
        flex={1}
        textAlign="center"
        className="draggable"
        fontSize="sm"
        fontWeight="medium"
        color={colorMode === 'dark' ? 'white' : 'gray.800'}
      >
        Volando - the NebulaFS client
      </Box>

      <HStack spacing={0} className="title-bar-buttons">
        <IconButton
          aria-label="Minimize"
          icon={<MinusIcon boxSize={3} />}
          size="xs"
          variant="ghost"
          onClick={handleMinimize}
          borderRadius={0}
          color={colorMode === 'dark' ? 'white' : 'gray.800'}
          _hover={{ bg: colorMode === 'dark' ? 'gray.600' : 'gray.300' }}
        />
        <IconButton
          aria-label="Maximize"
          icon={
            <Box
              boxSize={4}
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <svg width="100%" height="100%" viewBox="0 0 12 12">
                <path
                  d="M1,1 h10 v10 h-10 z"
                  stroke="currentColor"
                  strokeWidth="1"
                  fill="none"
                />
              </svg>
            </Box>
          }
          size="xs"
          variant="ghost"
          onClick={handleMaximize}
          borderRadius={0}
          color={colorMode === 'dark' ? 'white' : 'gray.800'}
          _hover={{ bg: colorMode === 'dark' ? 'gray.600' : 'gray.300' }}
        />
        <IconButton
          aria-label="Close"
          icon={<CloseIcon boxSize={3} />}
          size="xs"
          variant="ghost"
          onClick={handleClose}
          borderRadius={0}
          color={colorMode === 'dark' ? 'white' : 'gray.800'}
          _hover={{ bg: 'red.500', color: 'white' }}
        />
      </HStack>
    </Box>
  );
};
