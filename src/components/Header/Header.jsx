import React from 'react';
import LogoWl from '/logo-wl.png';
import { Link } from 'react-scroll';
import { secoes } from '../../constants.js';
import './Header.css';

const Header = () => {
  return (
    <header className='header'>
      <nav className='navegacao'>

        <div className='link-wl'>
          <Link to='home' smooth={true} duration={500}>
            <img className='logo-wl' src={LogoWl} alt='Logo WL' />
          </Link>
        </div>

        <div className='indices'>
          <ul>
            {secoes.map(({ para, rotulo, deslocamento }) => (
              <li key={para}>
                <Link
                  className='links'
                  activeClass='ativo'
                  to={para}
                  spy={true}
                  smooth={true}
                  duration={500}
                  offset={deslocamento}
                >
                  {rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </nav>
    </header>
  )
}

export default Header
