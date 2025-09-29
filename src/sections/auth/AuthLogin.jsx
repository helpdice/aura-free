import PropTypes from 'prop-types';
import React from 'react';
import { Input, Checkbox, Grid, Container, Link, Button, FormWrapper } from '@helpdice/ui';
import { EyeOpen, EyeClosed } from '@helpdice/icons';

// third-party
import * as Yup from 'yup';

// ============================|| JWT - LOGIN ||============================ //

export default function AuthLogin({ isDemo = false }) {
  const [checked, setChecked] = React.useState(false);

  const [showPassword, setShowPassword] = React.useState(false);
  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  return (
    <>
      <FormWrapper
        initialValues={{
          email: 'info@helpdice.com',
          password: '123456',
          submit: null
        }}
        validationSchema={Yup.object().shape({
          email: Yup.string().email('Must be a valid email').max(255).required('Email is required'),
          password: Yup.string()
            .required('Password is required')
            .test('no-leading-trailing-whitespace', 'Password cannot start or end with spaces', (value) => value === value.trim())
            .max(10, 'Password must be less than 10 characters')
        })}
      >
        {({ errors, handleBlur, handleChange, touched, values }) => (
          <form noValidate>
            <Grid.Container gap={3}>
              <Grid xs={24}>
                <Input
                  width="100%"
                  id="email-login"
                  type="email"
                  value={values.email}
                  name="email"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  fullWidth
                  error={Boolean(touched.email && errors.email) && errors.email}
                >
                  Email Address
                </Input>
              </Grid>
              <Grid xs={24}>
                <Input
                  width="100%"
                  error={Boolean(touched.password && errors.password) && errors.password}
                  id="-password-login"
                  type={showPassword ? 'text' : 'password'}
                  value={values.password}
                  name="password"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  iconRight={showPassword ? <EyeOpen /> : <EyeClosed />}
                  iconClickable
                  onIconClick={handleClickShowPassword}
                  placeholder="Enter password"
                >
                  Password
                </Input>
              </Grid>
              <Grid xs={24}>
                <Container direction="row" style={{ gap: '10px', alignItems: 'baseline', justifyContent: 'space-between' }}>
                  <Checkbox
                    checked={checked}
                    onChange={(event) => setChecked(event.target.checked)}
                    name="checked"
                    color="primary"
                    scale={0.8}
                  >
                    Keep me sign in
                  </Checkbox>
                  <Link href="#">Forgot Password?</Link>
                </Container>
              </Grid>
              <Grid size={12}>
                <Button color="default">Login</Button>
              </Grid>
            </Grid.Container>
          </form>
        )}
      </FormWrapper>
    </>
  );
}

AuthLogin.propTypes = { isDemo: PropTypes.bool };
