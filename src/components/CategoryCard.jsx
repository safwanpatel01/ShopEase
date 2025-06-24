import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/products?category=${category.id}`}
      className="card-hover p-6 text-center group"
    >
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {category.icon}
      </div>
      <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
        {category.name}
      </h3>
    </Link>
  );
};

export default CategoryCard;