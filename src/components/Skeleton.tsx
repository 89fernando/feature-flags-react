import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function MySkeleton() {
  return (
    <div className="space-y-2 p-8">
      <Skeleton height={55} />
    </div>
  );
}
