import React from 'react';
import './Project.css';

const Project = ({ foto, largura, altura, nome, descricao, tecnologias, linkRepositorio, linkSite }) => {
  return (
    <article className='project'>

        <div className='sessao-imagem revelar de-esquerda'>
            <div className='moldura-projeto'>
                <img
                    className='foto-projeto'
                    src={foto}
                    width={largura}
                    height={altura}
                    alt={`Foto do ${nome}`}
                    loading='lazy'
                />
            </div>
        </div>

        <div className='sessao-informacoes revelar de-direita atraso-1'>

            <h2 className='nome-projeto'>{nome}</h2>

            <p className='descricao'>
                {descricao}
            </p>

            <ul className='tecnologias-usadas'>
                {tecnologias.map((tecnologia) => (
                  <li className='tag-tecnologia' key={tecnologia}>
                      {tecnologia}
                  </li>
                ))}
            </ul>

            <div className='repositorio-acoes'>

                <a href={linkRepositorio} className='repositorio' target='_blank' rel='noopener noreferrer'>
                    <p className='nome-rep'>Ver repositório</p>
                    <img
                        className='logo-repositorio'
                        src='/github.png'
                        alt='Logo GitHub'
                    />
                </a>

                <a href={linkSite} className='site' target='_blank' rel='noopener noreferrer'>
                    <p className='nome-rep'>Visitar site</p>
                    <img
                        className='logo-site'
                        src='/right-arrow.png'
                        alt='Logo seta'
                    />
                </a>

            </div>
        </div>

    </article>
  )
}

export default Project
