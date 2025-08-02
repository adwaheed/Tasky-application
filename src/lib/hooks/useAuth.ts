import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import {
  selectCurrentUser,
  selectCurrentToken,
  selectTempEmail,
  setCredentials,
  setTempEmail,
  clearTempEmail,
  logout,
} from '../features/auth/authSlice';
import {
  useLoginMutation,
  useSignupMutation,
  useVerifyOtpMutation,
  useResendOtpMutation,
} from '../services/api';

export const useAuth = () => {
  const user = useSelector(selectCurrentUser);
  const token = useSelector(selectCurrentToken);
  const tempEmail = useSelector(selectTempEmail);
  const dispatch = useDispatch();
  const router = useRouter();

  const [login] = useLoginMutation();
  const [signup] = useSignupMutation();
  const [verifyOtp] = useVerifyOtpMutation();
  const [resendOtp] = useResendOtpMutation();

  const handleLogin = async (email: string, password: string) => {
    try {
      const result = await login({ email, password }).unwrap();
      dispatch(setCredentials(result));
      router.push('/dashboard');
    } catch (err) {
      throw err;
    }
  };

  const handleSignup = async (name: string, email: string, password: string) => {
    try {
      await signup({ name, email, password }).unwrap();
      dispatch(setTempEmail(email));
      router.push('/otp');
    } catch (err) {
      throw err;
    }
  };

  const handleVerifyOtp = async (otp: string) => {
    if (!tempEmail) throw new Error('No email found for OTP verification');
    try {
      await verifyOtp({ email: tempEmail, otp }).unwrap();
      dispatch(clearTempEmail());
      router.push('/login');
    } catch (err) {
      throw err;
    }
  };

  const handleResendOtp = async () => {
    if (!tempEmail) throw new Error('No email found for OTP verification');
    try {
      await resendOtp({ email: tempEmail }).unwrap();
    } catch (err) {
      throw err;
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
  };

  return {
    user,
    token,
    tempEmail,
    handleLogin,
    handleSignup,
    handleVerifyOtp,
    handleResendOtp,
    handleLogout,
  };
};