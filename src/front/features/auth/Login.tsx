import { FormEvent, useEffect, useState } from 'react';
import {
  VStack,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputRightElement,
  Button,
  Spinner,
  Box,
  Alert,
  AlertIcon,
  Divider,
  Container,
  Heading,
} from '@chakra-ui/react';
import { useFormik } from 'formik';
import * as yup from 'yup';

import { ILogin } from '../../types/auth';
import { useAuthActions } from '../app/appHooks';
import { useAppSelector } from '../../store';
import { selectSimStatus } from '../app/appSlice';
import { useLoaderData } from 'react-router-dom';
import { Auth } from '../../../types/auth';
import { LoginResponse } from '../../api/auth';

const styles = {
  center: {
    height: '60vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};

export const Login = () => {
  const [show, setShow] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const { trySignIn, signIn } = useAuthActions();

  const connnected = useAppSelector(selectSimStatus);
  const authStatus = useLoaderData() as Auth;

  const handleClick = () => setShow(!show);

  useEffect(() => {
    if (authStatus && authStatus.isAuth && authStatus.userId) {
      const data: LoginResponse = {
        accessToken: authStatus.token,
        refreshToken: authStatus.refreshToken,
        id: authStatus.userId,
        user: {},
      };
      signIn(data);
    }
    setIsLoading(false);
  }, [authStatus]);

  const initialValues: ILogin = {
    email: '',
    password: '',
  };

  const validationSchema = yup.object({
    email: yup.string().email().required('required'),
    password: yup.string().required('required'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      await handleLogin(values, setSubmitting);
    },
    validateOnBlur: true,
    validateOnChange: false,
  });

  const handleSubmit = (e: FormEvent) => {
    setError('');
    e.preventDefault();
    formik.submitForm();
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleLogin = async (values: ILogin, setSubmitting: any) => {
    try {
      setError('');
      const resp = await trySignIn(values);
      if (resp === 400) {
        setError('Something is not quite right.');
      }
      setSubmitting(false);
      // signIn(values);
    } catch (error) {
      setError('something is not quite right');
    }
  };

  const { errors, touched, handleChange, isSubmitting, values } = formik;

  if (isLoading) {
    return (
      <Box sx={styles.center}>
        <Spinner />
      </Box>
    );
  }
  return (
    <form onSubmit={handleSubmit}>
      <Container
        display="flex"
        flexDirection="column"
        justifyContent="center"
        css={{ minHeight: '100vh' }}
        w="90%"
      >
        <Box w="100%" bg="blue.900" p={8} borderRadius={8}>
          <VStack spacing={4} align="flex-start">
            <Heading size="md">Welcome back</Heading>
            <FormControl>
              <FormLabel>Email</FormLabel>
              <Input
                type="email"
                name="email"
                onChange={handleChange}
                value={values.email}
              />
              {errors.email && touched && <p>Something is not quite right</p>}
            </FormControl>
            <FormControl>
              <FormLabel>Password</FormLabel>
              <InputGroup>
                <Input
                  type={show ? 'text' : 'password'}
                  name="password"
                  autoComplete="true"
                  value={values.password}
                  onChange={handleChange}
                />
                <InputRightElement width="4.5rem">
                  <Button h="1.75rem" size="sm" onClick={handleClick}>
                    {show ? 'Hide' : 'Show'}
                  </Button>
                </InputRightElement>
              </InputGroup>
            </FormControl>
            <Button
              mt={4}
              colorScheme="teal"
              type="submit"
              disabled={isSubmitting}
            >
              Sign in
            </Button>
            {error && (
              <Alert status="error">
                <AlertIcon />
                {error}
              </Alert>
            )}
          </VStack>
        </Box>
      </Container>
    </form>
  );
};
