        let carrinho = [];
        let escolhas = {};

        function handleEnter(e) { if(e.key === 'Enter') validaAcesso(); }

        function validaAcesso() {
            const pass = document.getElementById('pass-field').value.toUpperCase();
            if(pass === "SEMMALDADE2026" || pass === "123") {
                const tela = document.getElementById('tela-bloqueio');
                tela.style.opacity = '0';
                setTimeout(() => { tela.style.display = 'none'; document.body.style.overflow = 'auto'; }, 800);
            } else { alert("ACESSO NEGADO."); }
        }

        function toggleCart() { document.getElementById('carrinho-lateral').classList.toggle('aberto'); }

        function selecionarTamanho(btn, tam, prodId) {
            const pai = btn.parentElement;
            pai.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            escolhas[prodId] = tam;
        }

        function adicionar(nome, preco, prodId) {
            const tam = escolhas[prodId];
            if(!tam) { alert("POR FAVOR, SELECIONE UM TAMANHO."); return; }
            
            carrinho.push({ nome, preco, tam });
            atualizaCarrinho();
            if(!document.getElementById('carrinho-lateral').classList.contains('aberto')) toggleCart();
        }

        function remover(index) {
            carrinho.splice(index, 1);
            atualizaCarrinho();
        }

        function atualizaCarrinho() {
            const lista = document.getElementById('cart-list');
            const cont = document.getElementById('cart-count');
            const totalDisplay = document.getElementById('cart-total');
            
            lista.innerHTML = "";
            let total = 0;

            carrinho.forEach((item, i) => {
                total += item.preco;
                lista.innerHTML += `
                    <div class="item-no-carrinho">
                        <div>
                            <p style="font-weight: 900; font-size: 1.1rem;">${item.nome}</p>
                            <p style="color: #888;">Tamanho: ${item.tam}</p>
                            <button onclick="remover(${i})" style="background:none; border:none; color: #ff4444; cursor:pointer; text-decoration: underline; font-size: 12px; margin-top: 10px;">Excluir</button>
                        </div>
                        <p style="font-weight: 900;">R$ ${item.preco.toFixed(2)}</p>
                    </div>
                `;
            });

            cont.innerText = carrinho.length;
            totalDisplay.innerText = total.toFixed(2).replace('.', ',');
        }

        function calcFrete() {
            const cep = document.getElementById('cep-input').value;
            if(cep.length < 8) { alert("CEP INVÁLIDO"); return; }
            document.getElementById('frete-msg').innerText = "🚚 FRETE FIXO BRASIL: R$ 20,00";
        }

        function checkoutWhats() {
            if(carrinho.length === 0) return;
            let msg = "Salve! Quero finalizar meu pedido Sem Maldade:%0A%0A";
            carrinho.forEach(i => msg += `• ${i.nome} - Tam: ${i.tam} - R$ ${i.preco.toFixed(2)}%0A`);
            msg += `%0A*Subtotal: R$ ${document.getElementById('cart-total').innerText}*`;
            window.open(`https://wa.me/5511989636387?text=${msg}`);
        }

        function checkoutInsta() {
            if(carrinho.length === 0) return;
            let texto = "Salve! Meu pedido Sem Maldade:\n\n";
            carrinho.forEach(i => texto += `• ${i.nome} (Tam: ${i.tam})\n`);
            texto += `\nTotal: R$ ${document.getElementById('cart-total').innerText}`;
            
            navigator.clipboard.writeText(texto).then(() => {
                alert("PEDIDO COPIADO! ✅\nCole a mensagem na DM que vou abrir agora.");
                window.open("https://ig.me/m/sem.maldade_________");
            });
        }
