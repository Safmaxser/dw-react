import { Image } from 'react-bootstrap';
import bannerImg from '../../assets/images/banner.jpg';

export function Banner() {
  return (
    <div className="banner">
      <Image fluid src={bannerImg} alt="К весне готовы!" />
      <h2 className="banner-header">К весне готовы!</h2>
    </div>
  );
}
