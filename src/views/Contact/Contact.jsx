import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';
import { useRevelar } from '../../hooks/useRevelar.js';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_CONTATO = import.meta.env.VITE_EMAILJS_TEMPLATE_CONTATO;
const TEMPLATE_RESPOSTA = import.meta.env.VITE_EMAILJS_TEMPLATE_RESPOSTA;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const Contact = ({ id }) => {

  const refSecao = useRevelar();
  const [status, setStatus] = useState('parado');

  const enviarMensagem = async (evento) => {
    evento.preventDefault();

    const formulario = evento.target;
    const dados = Object.fromEntries(new FormData(formulario));

    setStatus('enviando');

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_CONTATO, dados, {
        publicKey: PUBLIC_KEY,
      });

      setStatus('enviado');
      formulario.reset();
    } catch (erro) {
      console.error('Falha ao enviar a mensagem:', erro);
      setStatus('erro');
      return;
    }

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_RESPOSTA, dados, {
        publicKey: PUBLIC_KEY,
      });
    } catch (erro) {
      console.error('Mensagem entregue, mas a confirmação não saiu:', erro);
    }
  };

  return (
    <div id={id} ref={refSecao} className='container-contact secao'>

      <h1 className='topico revelar de-esquerda'>Contato</h1>

      <div className="sessoes-cont">

        <form
          className="formulario revelar de-esquerda"
          onSubmit={enviarMensagem}
        >

          <h2 className="titulos-form">Nome</h2>

          <input
            className='inputs'
            type="text"
            name="name"
            required
          />

          <h2 className="titulos-form">Email</h2>

          <input
            className='inputs'
            type="email"
            name="email"
            required
          />

          <h2 className="titulos-form">Mensagem</h2>

          <textarea
            className="mensagem"
            name="mensagem"
            required
          ></textarea>

          <button
            className='enviar-form'
            type='submit'
            disabled={status === 'enviando'}
          >
            {status === 'enviando' ? 'Enviando...' : 'Enviar mensagem'}
          </button>

          {status === 'enviado' && (
            <p className='feedback-envio feedback-sucesso'>
              Mensagem enviada! Confira seu e-mail, enviei uma confirmação.
            </p>
          )}

          {status === 'erro' && (
            <p className='feedback-envio feedback-erro'>
              Não consegui enviar agora. Me chame direto em walmirlima.dev@gmail.com.
            </p>
          )}

        </form>

        <div className="sessao-contatos revelar de-direita atraso-1">

          <h2 className="titulos-form">Email</h2>

          <p className='texto-email'>
            walmirlima.dev@gmail.com
          </p>

          <h2 className="titulos-form">Social</h2>

          <div className='redes-sociais'>

            <a
              href='https://www.linkedin.com/in/walmir-lima-da-silva-442300283/'
              target='_blank'
              className='card-social'
            >
              <img
                className='img-social'
                src={"/linkedin.png"}
                alt="Logo do Linkedin"
              />

              <p>LinkedIn</p>
            </a>

            <a
              href='https://github.com/Walmir07'
              target="_blank"
              className='card-social'
            >
              <img
                className='img-social'
                src={"/github.png"}
                alt="Logo do GitHub"
              />

              <p>GitHub</p>
            </a>

            <a
              href='https://gitlab.com/Walmir07'
              target="_blank"
              className='card-social'
            >
              <img
                className='img-social'
                src={"/gitlab.png"}
                alt="Logo do GitLab"
              />

              <p>GitLab</p>
            </a>

            <a
              href='https://discord.gg/walmir333'
              target='_blank'
              className='card-social'
            >
              <img
                className='img-social'
                src={"/discord.png"}
                alt="Logo do Discord"
              />

              <p>Discord</p>
            </a>

            <a
              href='https://instagram.com/walmir.lima_'
              target='_blank'
              className='card-social'
            >
              <img
                className='img-social'
                src={"/instagram.png"}
                alt="Logo do Instagram"
              />

              <p>Instagram</p>
            </a>

          </div>

          <p className="paragrafo-padrao">
            Vamos conversar! Se você tem uma pergunta,
            uma ideia de projeto ou apenas quer se conectar,
            estou sempre feliz em ouvir de você.
            Deixe-me uma mensagem e entrarei em contato em breve!
          </p>

        </div>

      </div>

    </div>
  )
}

export default Contact;