import PortfolioLink from './PortfolioLink';
import { profile } from '../data/portfolio';
export default function Footer() {
  return (
    <footer>
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <PortfolioLink section="home">Back to top ↑</PortfolioLink>
    </footer>
  );
}
