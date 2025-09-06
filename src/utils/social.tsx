import {Linking } from 'react-native';

export const GoToLinkdin = () =>{
    Linking.openURL('https://www.linkedin.com/in/alexandre-dias-94b70a271/');
};

export const GoToGithub = () =>{
    Linking.openURL('https://github.com/Alex-Dias4')
};

export const GoToEmail = () =>{
    Linking.openURL('mailto:alexandre.xandedias@gmail.com?subject=Contratar Serviço&body=Olá, escrevo para Alexandre dias ...')
};

export const GoToInsta = () =>{
    Linking.openURL('https://www.instagram.com/alexandredias_124/')
};

export const GoToWhatsapp = () =>{
    Linking.openURL('whatsapp://send?phone=+5574988111919&text=Olá, tudo bem?')
}

export const GoToFace = () =>{
    
}
