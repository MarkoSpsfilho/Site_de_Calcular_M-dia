function calcularMedia() {
    //==== PEGANDO AS VARIÁVEIS ====
    let nomeAluno = document.getElementById('nomeDoAluno').value;
    let nota1 = Number(document.getElementById('nota1').value);
    let nota2 = Number(document.getElementById('nota2').value);
    let nota3 = Number(document.getElementById('nota3').value);

    //==== VAR CASO NENHUM CAMPO SEJA PREENCHIDO ====
        if (nomeAluno === '') {
            document.getElementById('placeholder').classList.add('active');
            document.getElementById('aluno').textContent = 'Não é possível calcular a nota do aluno, por favor, coloque as infos pedidas';
            document.getElementById('media').textContent = '';
            document.getElementById('situacao').textContent = '';

            return; 
        }

        
    //==== CALCULANDO A MÉDIA ====
    let media = (nota1 + nota2 + nota3)/3;

    //VERIFICANDO A SITUAÇÃO
    let situacaoFinal; //Var para usar no if/else para a situação final
    if (media >= 7.0) {
        situacaoFinal = 'Aprovado(a)';
    }
    else if (media >= 5.0 && media <= 6.9) {
        situacaoFinal = 'Recuperação';
    }
    else {
        situacaoFinal = 'Reprovado(a)';
    }

    
    //==== EXIBINDO OS RESULTADOS NA DIV ====
    document.getElementById('aluno').textContent = 'Nome do(a) Aluno(a): ' + nomeAluno;
    document.getElementById('media').textContent = 'Média do(a) Aluno(a): ' + media.toFixed(2);
    document.getElementById('situacao').textContent = 'Situação do(a) Aluno(a): ' + situacaoFinal;

    //==== CONFIGURANDO A DIV QUE VAI MOSTRAR OS DADOS ====
    document.getElementById('placeholder').classList.add('active');
}