Documentação: Branches no Git
## 1. O que são branches?

Branches (ramificações) são utilizadas no Git para desenvolver funcionalidades, corrigir bugs e realizar experimentos sem alterar diretamente a branch principal do projeto.

Cada branch representa uma linha independente de desenvolvimento, facilitando o trabalho em equipe e a organização do código.

## 2. Principais branches
main: branch principal, geralmente contém a versão estável do projeto.
develop: branch utilizada para integrar funcionalidades em desenvolvimento, quando o projeto adota esse fluxo.
feature/nome: utilizada para desenvolver novas funcionalidades.
bugfix/nome: utilizada para corrigir erros.
hotfix/nome: utilizada para corrigir problemas urgentes em produção.

## 3. Comandos básicos
Listar branches
git branch

Criar uma branch
git branch feature/login

Criar e acessar uma branch
git switch -c feature/login

Trocar de branch
git switch main

Enviar uma branch para o repositório remoto
git push -u origin feature/login

Mesclar uma branch

Primeiro, acesse a branch que receberá as alterações:

git switch main
git merge feature/login

Excluir uma branch local
git branch -d feature/login

## 4. Fluxo de trabalho recomendado
Atualize a branch principal com as alterações mais recentes.
Crie uma branch para a tarefa.
Desenvolva e registre as alterações com commits.
Envie a branch para o repositório remoto.
Abra um Pull Request (ou Merge Request) para revisão.
Após a aprovação, integre as alterações à branch principal.
Exclua a branch quando ela não for mais necessária.

## 5. Boas práticas
Utilize nomes claros e descritivos para as branches.
Crie uma branch para cada funcionalidade ou correção.
Faça commits pequenos e com mensagens objetivas.
Mantenha sua branch atualizada com as alterações relevantes.
Evite desenvolver diretamente na main.
Revise o código antes de realizar o merge.

## 6. Exemplo prático

Para desenvolver uma funcionalidade de cadastro de usuários:

git switch main
git pull origin main
git switch -c feature/cadastro-usuarios

# Realize as alterações no código
git add .
git commit -m "feat: adiciona cadastro de usuários"
git push -u origin feature/cadastro-usuarios


Depois, abra um Pull Request para revisar e integrar as alterações.

Resumo: branches permitem organizar o desenvolvimento, isolar mudanças e colaborar com segurança em projetos versionados com Git.