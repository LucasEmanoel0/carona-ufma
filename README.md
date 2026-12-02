# 🚗 CaronaUFMA

Plataforma de caronas solidárias entre estudantes da Universidade Federal do Maranhão.

> 🚧 **Projeto em desenvolvimento**

## 🤔 O problema

Todos os dias, muitos estudantes vão sozinhos de carro para o campus, enquanto outros enfrentam ônibus lotados e longas esperas. Não existe um canal organizado e seguro para que alunos que fazem o mesmo trajeto se encontrem.

## 💡 A solução

O CaronaUFMA conecta motoristas e passageiros da própria universidade:

- **Segurança:** apenas estudantes com e-mail institucional (`@discente.ufma.br`) podem se cadastrar
- **Praticidade:** o motorista publica a rota e o horário, e o passageiro encontra a carona e solicita uma vaga
- **Economia e sustentabilidade:** menos carros vazios e custos divididos

## ✨ Funcionalidades planejadas

### MVP
- [ ] Cadastro e login restritos ao e-mail institucional
- [ ] Motorista cadastra carona (bairro de saída, campus, data, horário e vagas)
- [ ] Listagem de caronas com filtros por bairro e horário
- [ ] Passageiro solicita vaga, e motorista aceita ou recusa
- [ ] Controle automático de vagas disponíveis
- [ ] Página "Minhas caronas" (como motorista e como passageiro)

### Próximas versões
- [ ] Mapa com a rota e o ponto de encontro
- [ ] Avaliação entre motoristas e passageiros
- [ ] Caronas recorrentes (ex.: toda segunda, quarta e sexta às 7h)
- [ ] Contato direto com o motorista pelo WhatsApp

## 🛠️ Tecnologias

### Backend
| Tecnologia | Uso |
|---|---|
| [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/) | Servidor e API REST |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática |
| [PostgreSQL](https://www.postgresql.org/) | Banco de dados |
| [Drizzle ORM](https://orm.drizzle.team/) | Modelagem das tabelas, migrations e consultas |
| bcrypt + JWT | Autenticação segura |

### Frontend
| Tecnologia | Uso |
|---|---|
| [React](https://react.dev/) + [Vite](https://vitejs.dev/) | Interface web |
| [React Router](https://reactrouter.com/) | Navegação entre páginas |

### Infraestrutura
| Tecnologia | Uso |
|---|---|
| [Docker](https://www.docker.com/) | Banco de dados em ambiente de desenvolvimento |
| Git + GitHub | Versionamento, issues e pull requests (Git Flow) |

## 📁 Estrutura

```
carona-ufma/
├── backend/    # API, regras de negócio e banco de dados
└── frontend/   # interface web
```

## 👤 Autor

**Lucas Emanoel**: [GitHub](https://github.com/LucasEmanoel0)