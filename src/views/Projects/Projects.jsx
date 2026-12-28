import React from 'react';
import './Projects.css';
import Project from '../../components/Project/Project.jsx';
import { useRevelar } from '../../hooks/useRevelar.js';

const Projects = ({ id }) => {
  const refSecao = useRevelar();

  return (
    <div id={id} ref={refSecao} className='container-projects secao'>
        <h1 className='topico revelar de-esquerda'>Projetos</h1>

        <Project
            nome="RecruitSync"
            foto="/foto-recruitsync.jpeg"
            largura={1600}
            altura={803}
            descricao="O RecruitSync é um sistema desenvolvido para gerenciar e otimizar a seleção de candidatos em projetos de pesquisa e extensão. Com ele, o coordenador do projeto pode acessar os dados dos inscritos, avaliá-los em diferentes etapas e selecionar os mais aptos para integrar a sua equipe. Esse software foi criado para atender a necessidade de um professor que enfrentou dificuldades na formalização desse processo, o sistema se tornou uma solução eficiente para tornar a seleção mais organizada, ágil e precisa. Seu desenvolvimento foi feito por meio de tecnologias modernas e integração com banco de dados."
            linkRepositorio="https://github.com/Walmir07/RecruitSync"
            linkSite="https://recruit-sync.vercel.app/"
            tecnologias={['JavaScript', 'React', 'Next', 'Postgres', 'Git', 'Figma']}
        />

        <Project
            nome="Ecofy"
            foto="/foto-ecofy.png"
            largura={1366}
            altura={768}
            descricao="O Ecofy funciona como um catálogo full-stack, onde o usuário terá libardade de utilizar diversas funcionalidades para cadastrar, visualizar, atualizar ou deletar informações de plantas que estão cadastradas em um banco de dados, além disso, sua criação foi feita para aplicar conhecimentos e também torna-lo base para outros projetos maiores que virão no futuro. Esse projeto possui front-end e back-end separados, desenvolvidos em ReactJS e Node.js respectivamente, mas conectados juntamente com um banco de dados MongoDB, buscando sempre utilizar boas práticas de desenvolvimento, assim como tecnologias modernas e importantes."
            linkRepositorio="https://github.com/Walmir07/ecofy_web"
            linkSite="#"
            tecnologias={['JavaScript', 'React', 'Node', 'Express', 'Cloudinary', 'MongoDB', 'Git', 'Figma']}
        />

        <Project
            nome="Spotify - Clone"
            foto="/foto-spotify-clone.jpeg"
            largura={1348}
            altura={709}
            descricao="Este projeto de clone teve como objetivo recriar a experiência do Spotify, utilizando diversas tecnologias modernas e integração com banco de dados. Esse sistema permite que os usuários busquem músicas e artistas, reproduzam faixas e desfrutem de uma experiência imersiva. Desenvolvido durante a Jornada FullStack da Hashtag Treinamentos, este projeto foi muito importante por ampliar meus conhecimentos em desenvolvimento FullStack."
            linkRepositorio="https://github.com/Walmir07/projeto-spotify-fullstack"
            linkSite="#"
            tecnologias={['JavaScript', 'React', 'Node', 'Express', 'MongoDB', 'Git']}
        />

        <Project
            nome="Meu portfólio"
            foto="/tela-portfolio.png"
            largura={1352}
            altura={768}
            descricao="Este projeto se baseia em um portfólio responsável por apresentar informações e projetos pessoais desenvolvidos durente o meu aprendizado de programação. Durante o desenvolvimento desse projeto pude fazer uso de diversas ferramentas importantes e até mesmo aplicar meus conhecimentos deprogramação, pois por se tratar de um projeto próprio, estive desde a prototipação, até desenvolvimento das interfaces e funcionalidades."
            linkRepositorio="https://github.com/Walmir07/portfolio-walmir"
            linkSite="https://portfolio-walmir.vercel.app/"
            tecnologias={['JavaScript', 'React', 'Node', 'Express', 'MongoDB', 'Git']}
        />

        <hr/>

    </div>
  )
}

export default Projects