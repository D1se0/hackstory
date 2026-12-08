import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export function Panel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('glass rounded-md p-6', className)} {...props} />;
}
