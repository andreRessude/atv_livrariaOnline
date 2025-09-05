import Card from './Components/Card/index.jsx'
import imgLivro1 from './assets/img_livro_o_poder_do_habito.jpg'
import imgLivro2 from './assets/img_livro_a_nova_psicologia_do_sucesso.jpg'
import imgLivro3 from './assets/img_livro_as_armas_da_persuasao.jpg'
import './App.css'

function App() {

  return (
    <>
      <Card 
        titulo = "O Poder do Hábito"
        autor = "Charles Duhigg"
        descricao = "Durante os últimos dois anos, uma jovem transformou quase todos os aspectos de sua vida. Parou de fumar, correu uma maratona e foi promovida. Em um laboratório, neurologistas descobriram que os padrões dentro do cérebro mudaram de maneira Publicitários da Procter & Gamble observaram vídeos de pessoas fazendo a cama."
        qtdExemplares = "10"
        img = {imgLivro1}
        />
      <Card 
        titulo = "Minsdet: A nova psicologia do sucesso"
        autor = "Carol S. Dweck"
        descricao = "Dwec revela de forma brilhante como o sucesso pode ser alcançado pela maneira como lidamos com nossos objetivos."
        qtdExemplares = "5"
        img = {imgLivro2}
        />
      <Card
        titulo = "As armas da persuasao"
        autor = "Robert B. Cialdini"
        descricao = "Depois de passar anos caindo na lábia de vendedores, arrecadadores de doações e operadores de telemarketing, o psicológo Robert B. Cialdini resolveu se dedicar ao estudo da persuasão."
        qtdExemplares = "4"
        img = {imgLivro3}
      />
    </>
  )
}

export default App
