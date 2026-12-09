import { SignUp } from '@clerk/nextjs';
import { Suspense } from 'react';

const SignUpPage = () => {
  return (
    <Suspense>
      <SignUp />
    </Suspense>
  );
};
export default SignUpPage;
