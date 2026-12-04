import { Link } from 'react-router-dom';

export default function PortfolioLink({ section, ...props }) {
  return <Link to={{ pathname: '/', hash: section }} {...props} />;
}
