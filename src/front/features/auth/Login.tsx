import { FormEvent, useState } from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { ILogin } from '../../types/auth';
import { login } from '../../api/auth';
import styles from './Login.module.scss';
import { storeTokens } from './helpers/storage';
import { useAuth } from './authContext/useAuth';

import { screenroutes } from '../../routes/screenroutes';

export const Login = () => {
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  const [formError, setFormError] = useState(false);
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
    onSubmit: async (values) => {
      await handleLogin(values);
    },
    validateOnBlur: true,
    validateOnChange: false,
  });

  const handleSubmit = (e: FormEvent) => {
    setFormError(false);
    e.preventDefault();
    formik.submitForm();
  };

  const handleLogin = async (values: ILogin) => {
    try {
      const { data } = await login(values);
      storeTokens(data.token, data.refreshToken);
      setAuth(true);
      navigate(screenroutes.DASHBOARD);
    } catch (error) {
      setFormError(true);
    }
  };

  const { touched, values, errors, handleChange } = formik;
  return (
    <form onSubmit={handleSubmit} className={styles.login}>
      <fieldset>
        <p>
          <label htmlFor='email'>Email address</label>
          <input
            type='text'
            name='email'
            value={values.email}
            onChange={handleChange}
          />
          {errors.email && touched && <span>Something is not quite right</span>}
        </p>
        <p>
          <label htmlFor='password'>Password</label>
          <input
            type='password'
            name='password'
            value={values.password}
            onChange={handleChange}
          />
        </p>
        <input type='submit' value='Log in' />
        {formError && <p>Those details didn't work.</p>}
      </fieldset>
    </form>
  );
};
