import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Projeto {
  nome: string;
  descricao: string;
  techs: string;
  link: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class AppComponent {
  isDark = false;
  mensagemEnviada = false;

  projetos: Projeto[] = [
    { nome: 'Portfólio Pessoal', descricao: 'Meu portfólio desenvolvido em Angular e CSS puro.', techs: 'Angular, TypeScript, CSS', link: '#' },
    { nome: 'Sistema de Tarefas', descricao: 'Aplicação web para gerenciar tarefas com armazenamento local.', techs: 'Angular, Node.js, MySQL', link: '#' },
    { nome: 'API de Produtos', descricao: 'API RESTful em Node.js e Python para cadastro de produtos.', techs: 'Node.js, Python, MySQL', link: '#' },
  ];

  toggleTheme(): void {
    this.isDark = !this.isDark;
    document.body.classList.toggle('dark', this.isDark);
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
  }

  enviarContato(event: Event): void {
    event.preventDefault();
    this.mensagemEnviada = true;
    setTimeout(() => this.mensagemEnviada = false, 3000);
  }

  scrollToSection(id: string): void {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}
