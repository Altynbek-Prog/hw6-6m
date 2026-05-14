import './header.scss';
import { Link } from 'react-router-dom';
import { useCategoryStore } from '../../store/store';
import { useCartStore } from '../../store/store';

const Header = () => {
    const { categories } = useCategoryStore();

    const cart = useCartStore((state) => state.cart);

    const totalCount = cart.reduce((acc, item) => {
        return acc + item.quantity;
    }, 0);

    return (
        <header className="header">
            <div className="container header__container">

                <h1 className="header__logo">
                    <Link to="/">Shop</Link>
                </h1>

                <nav className="header__nav">
                    <Link className="header__nav__link" to="/">
                        home
                    </Link>

                    {categories.map((category) => (
                        <Link
                            className="header__nav__link"
                            to={`/${category}`}
                            key={category}
                        >
                            {category}
                        </Link>
                    ))}

                    <Link className="header__cart" to="/cart">
                        cart

                        {totalCount > 0 && (
                            <span className="cart__count">
                                {totalCount > 9 ? '9+' : totalCount}
                            </span>
                        )}
                    </Link>
                </nav>

            </div>
        </header>
    );
};

export default Header;