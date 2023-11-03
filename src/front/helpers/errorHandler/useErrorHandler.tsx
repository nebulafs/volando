import { useToast } from '@chakra-ui/react';

/**
 *
 * @param {string} error The code from the endpoint
 * @param {string} defaultError Message to display if `error` doesn't match any known error code
 * @returns void
 */
export const useErrorHandler = () => {
  const toast = useToast();

  const handleError = (error: string, defaultError?: string) => {
    if (error === 'ASGN001') {
      toast({
        title: 'Flight does not match assignment',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
      return;
    }

    toast({
      title: defaultError || 'Something went wrong',
      status: 'error',
      duration: 2000,
      isClosable: true,
    });
    return;
  };

  return { handleError };
};
