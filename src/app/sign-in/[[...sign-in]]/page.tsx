import { SignIn } from '@clerk/nextjs';
import { Suspense } from 'react';

const SignInPage = () => {
  return (
    <Suspense>
      <SignIn />
    </Suspense>
  );
};
export default SignInPage;
