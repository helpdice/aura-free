import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

// ui
import { LinkButton, Button, Grid, Input, Container, Text, FormWrapper } from '@helpdice/ui';

// third-party
import * as Yup from 'yup';

import { strengthColor, strengthIndicator } from 'utils/password-strength';

// assets
import { EyeOpen, EyeClosed } from '@helpdice/icons';

// ============================|| JWT - REGISTER ||============================ //

export default function AuthRegister() {
  const [level, setLevel] = useState();
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const changePassword = (value) => {
    const temp = strengthIndicator(value);
    setLevel(strengthColor(temp));
  };

  const [searchParams] = useSearchParams();
  const auth = searchParams.get('auth'); // get auth and set route based on that

  useEffect(() => {
    changePassword('');
  }, []);

  return (
    <>
      <FormWrapper
        initialValues={{
          firstname: '',
          lastname: '',
          email: '',
          company: '',
          password: '',
          submit: null
        }}
        validationSchema={Yup.object().shape({
          firstname: Yup.string().max(255).required('First Name is required'),
          lastname: Yup.string().max(255).required('Last Name is required'),
          email: Yup.string().email('Must be a valid email').max(255).required('Email is required'),
          password: Yup.string()
            .required('Password is required')
            .test('no-leading-trailing-whitespace', 'Password cannot start or end with spaces', (value) => value === value.trim())
            .max(10, 'Password must be less than 10 characters')
        })}
      >
        {({ errors, handleBlur, handleChange, touched, values }) => (
          <form noValidate>
            <Grid.Container gap={2}>
              <Grid xs={24} md={12}>
                <Input
                  id="firstname-login"
                  type="firstname"
                  value={values.firstname}
                  name="firstname"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  placeholder="John"
                  fullWidth
                  error={Boolean(touched.firstname && errors.firstname) && errors.firstname}
                />
              </Grid>
              <Grid xs={24} md={12}>
                <Input
                  fullWidth
                  error={Boolean(touched.lastname && errors.lastname) && errors.lastname}
                  id="lastname-signup"
                  type="lastname"
                  value={values.lastname}
                  name="lastname"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  placeholder="Doe"
                />
              </Grid>
              <Grid xs={24}>
                <Input
                  width="100%"
                  error={Boolean(touched.company && errors.company) && errors.company}
                  id="company-signup"
                  value={values.company}
                  name="company"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  placeholder="Demo Inc."
                />
              </Grid>
              <Grid xs={24}>
                <Input
                  width="100%"
                  error={Boolean(touched.email && errors.email) && errors.email}
                  id="email-login"
                  type="email"
                  value={values.email}
                  name="email"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  placeholder="demo@company.com"
                />
              </Grid>
              <Grid xs={24}>
                <Input
                  width="100%"
                  error={Boolean(touched.password && errors.password) && errors.password}
                  id="password-signup"
                  type={showPassword ? 'text' : 'password'}
                  value={values.password}
                  name="password"
                  onBlur={handleBlur}
                  onChange={(e) => {
                    handleChange(e);
                    changePassword(e.target.value);
                  }}
                  iconClickable
                  onIconClick={handleClickShowPassword}
                  iconRight={showPassword ? <EyeOpen /> : <EyeClosed />}
                  placeholder="******"
                />
                {/* <FormControl fullWidth sx={{ mt: 2 }}>
                  <Grid container spacing={2} alignItems="center">
                    <Grid>
                      <Box sx={{ bgcolor: level?.color, width: 85, height: 8, borderRadius: '7px' }} />
                    </Grid>
                    <Grid>
                      <Typography variant="subtitle1" fontSize="0.75rem">
                        {level?.label}
                      </Typography>
                    </Grid>
                  </Grid>
                </FormControl> */}
              </Grid>
              <Grid xs={24}>
                <Text small>
                  By Signing up, you agree to our &nbsp;
                  <Link variant="subtitle2" to="#">
                    Terms of Service
                  </Link>
                  &nbsp; and &nbsp;
                  <Link variant="subtitle2" to="#">
                    Privacy Policy
                  </Link>
                </Text>
              </Grid>
              {errors.submit && (
                <Grid xs={24}>
                  <Text error>{errors.submit}</Text>
                </Grid>
              )}
              <Grid size={12}>
                <Button fullWidth size="large" variant="contained" color="primary">
                  Create Account
                </Button>
              </Grid>
            </Grid.Container>
          </form>
        )}
      </FormWrapper>
    </>
  );
}
