import type { JSX } from 'react';
import classNames from 'classnames';

export type SkeletonProps = JSX.IntrinsicElements['div'];

export function Skeleton(props: SkeletonProps) {
  return (
    <div {...props} className={classNames(props.className, "skeleton")} />
  );
}
