import WebRouter from "@/routes/WebRouter";

// O layout (header, seções e rodapé) é da HomePage: é a única tela e o header
// depende das seções dela para destacar a ativa.
function App() {
  return <WebRouter />;
}

export default App;
