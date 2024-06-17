import { Login } from '../auth';
import logo from '../../assets/images/nebula-logo-white.svg';
import { Center } from '@chakra-ui/react';

export const Landing = () => {
  return (
    <>
      <Center mt={8}>
        <img src={logo} alt="Nebula" style={{ maxWidth: '150px' }} />
      </Center>
      <Login />
    </>
  );
};
