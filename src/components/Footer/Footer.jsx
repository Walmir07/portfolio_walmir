import React from 'react';
import './Footer.css';

const Footer = () => {
  const ano = new Date().getFullYear();

  return (
    <footer className='footer'>

      <p className='texto-footer'>
        © {ano} Walmir Lima · Todos os direitos reservados
      </p>

      <p className='texto-footer footer-creditos'>
        Ícones por <a href='https://www.freepik.com' target='_blank' rel='noopener noreferrer'>Freepik</a>, via <a href='https://www.flaticon.com' target='_blank' rel='noopener noreferrer'>Flaticon</a>
      </p>

    </footer>
  )
}

export default Footer
