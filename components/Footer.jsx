import React from 'react';
import { AiFillInstagram, AiOutlineTwitter } from 'react-icons/ai';

const Footer = () => {
  return (
    <div className='footer-container'>
      <p>© 2025 Rahul Samanta. All rights reserved.</p>
      <p className='icons'>
        <a
          href='https://www.instagram.com/mr_rahul_onism/?hl=en'
          target='_blank'
          rel='noopener noreferrer'
          title='Instagram'
        >
          <AiFillInstagram />
        </a>
        <a
          href='https://x.com/rahulsamanta_82'
          target='_blank'
          rel='noopener noreferrer'
          title='Twitter'
        >
          <AiOutlineTwitter />
        </a>
      </p>
    </div>
  );
};

export default Footer;
