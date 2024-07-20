import { useQuery } from '@tanstack/react-query';
import { getUser } from '../../../api/user';
import { numberFormat } from '../../../helpers/currency';
import {
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  Spacer,
  Text,
} from '@chakra-ui/react';
import { useAuthActions } from '../../app/appHooks';

export const UserData = () => {
  const { logOut } = useAuthActions();
  const { data, isLoading, isError } = useQuery({
    queryKey: ['user'],
    queryFn: getUser,
  });

  const handleLogout = () => {
    logOut();
  };

  if (isLoading) {
    return (
      <div>
        <p>Loading... </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div>
        <p>Oops, something went wrong</p>
      </div>
    );
  }

  return (
    <>
      <Flex mb={2} px={4}>
        <Box>
          <Heading size="xs">Welcome, {data.data.displayName}</Heading>
          <Text>
            Balance: v${numberFormat.format(data.data.Wallet[0].amount)}
          </Text>
        </Box>
        <Spacer />

        <Button variant="solid" onClick={handleLogout}>
          Log out
        </Button>
      </Flex>
      <Divider color="teal" />
    </>
  );
};
