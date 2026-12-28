import React from 'react';
import './Home.css';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-scroll';
import DownloadCV from '../../components/DownloadCV/DownloadCV.jsx';
import { useRevelar } from '../../hooks/useRevelar.js';

const Home = ({ id }) => {
  const refSecao = useRevelar();

  return (
    <div id={id} ref={refSecao} className='container-home secao'>

      <div className='elementos'>
        <p className='paragrafo1 revelar de-esquerda'>Olá, meu nome é</p>

        <h1 className='nome revelar de-esquerda atraso-1'>WALMIR LIMA</h1>

        <h1 className='animacao revelar de-esquerda atraso-2'>
          <TypeAnimation
            sequence={[
              'Desenvolvedor Full-Stack',
              1500,
              'Desenvolvedor Web',
              1500,
            ]}
            repeat={Infinity}
            style={{ color: '#BBC6FF' }}
          />
        </h1>

        <p className='paragrafo-home revelar de-esquerda atraso-3'>Inovando a web com propósito e precisão. Como desenvolvedor FullStack, construo experiências digitais acessíveis e intuitivas, deixando um impacto duradouro.</p>

        <div className='acoes revelar de-esquerda atraso-4'>

          <DownloadCV></DownloadCV>

          <Link className='link-contatos' to="contatos" smooth={true} duration={500}>
            Entrar em contato
            <img className='logos' src='/right-arrow.png' alt='Logo de seta para direita'></img>
          </Link>

        </div>
      </div>

      <div className='area-foto revelar de-direita atraso-1'>
        <img className="foto-home" src="/foto-walmir.jpg" alt="Minha foto" />
      </div>

    </div>
  )
}

export default Home
