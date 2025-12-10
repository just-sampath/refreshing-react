import React from 'react';
import { Link, NavLink } from 'react-router-dom';

function Header() {
    return (
        <div>
            <Link to="/">Home</Link> |{' '}
            <NavLink to="/about" className={({ isActive, _isPending }) => `${isActive ? 'bg-emerald-700' : 'bg-white'}`}>About</NavLink> |{' '}
            <NavLink to='/weather'>Weather</NavLink>
        </div>
    );
}

export default Header;