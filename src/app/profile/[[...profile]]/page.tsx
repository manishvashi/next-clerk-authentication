import { UserProfile } from '@clerk/nextjs';
import { Suspense } from 'react';

const ProfilePage = () => {
  return (
    <div className='flex items-center justify-center'>
      <Suspense>
        <UserProfile />
      </Suspense>
    </div>
  );
};

export default ProfilePage;
