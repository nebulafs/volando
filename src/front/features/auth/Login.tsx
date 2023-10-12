import { useFormik } from "formik";
import { FormEvent } from "react";
import * as yup from "yup";
import { ILogin } from "../../types/auth";
import { login } from "../../api/auth";
import styles from "./Login.module.scss";

export const Login = () => {
  const initialValues: ILogin = {
    email: "",
    password: "",
  };

  const validationSchema = yup.object({
    email: yup.string().email().required("required"),
    password: yup.string().required("required"),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      console.log(values);
      handleLogin(values);
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    formik.submitForm();
  };

  const handleLogin = async (data: ILogin) => {
    const response = await login(data);
    const result = await response.data;
    console.log(result);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.login}>
      <fieldset>
        <p>
          <label htmlFor="email">Email address</label>
          <input
            type="text"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
          />
        </p>
        <p>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
          />
        </p>
        <input type="submit" value="Log in" />
        {formik.errors && <p>something is not quite right</p>}
      </fieldset>
    </form>
  );
};
