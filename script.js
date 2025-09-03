const form = document.querySelector('#form');

form.addEventListener('submit', function(e){
    e.preventDefault();

    const fields = [
    {
      id: 'nome',
      label: 'nome',
      validador: nameIsValid
    },
    {
      id: 'sobrenome',
      label:'Sobrenome',
      validador: nameIsValid
    },
    {
      id: 'rg',
      label: 'rg',
      validador: rgIsValid
    },
    {
      id: 'email',
      label:'email',
      validador: emailIsValid
    },
    {
      id:'cpf',
      label:'cpf',
      validador: cpfIsValid
    },
    {
      id: 'telefone',
      label: 'telefone',
      validador: telefoneIsValid
    },
    {
      id: 'logradouro',
      label: 'logradouro',
      validador: isSelected
    },
    {
      id: 'estado',
      label: 'estado',
      validador: isSelected
    },
    {
      id: 'cep',
      label: 'cep',
      validador: cepIsValid
    },
    {
      id: 'cidade',
      label: 'cidade',
      validador: nameIsValid
    },
    {
      id:'endereco',
      label:'endereco',
      validador: enderecoIsValid
    },
    {
      id:'curso',
      label: 'curso',
      validador: nameIsValid
    },
    {
      id:'anoConclusao',
      label:'anoConslusao',
      validador: anoConclusao
    }
  ]
    
  const iconeErro = '<i class="fa-solid fa-circle-exclamation"></i>'
  
  fields.forEach(function(field){
    const input= document.getElementById(field.id);
    const inputValue = input.value;
    const inputBox = input.closest('.input_box');
    
    const erroSpan = inputBox.querySelector('.erro');
    erroSpan.innerHTML = '';

    inputBox.classList.remove('invalid');
    inputBox.classList.add('valid');

    const fieldValidador= field.validador(inputValue)
    if(!fieldValidador.isValid){
        erroSpan.innerHTML = `${iconeErro} ${fieldValidador.errorMensagem}`;
        inputBox.classList.add('invalid');
        inputBox.classList.remove('valid');
        return;
    }
    });

  const escolaridade= document.getElementsByName('escolaridade');
  const radioContainer=document.querySelector('.radio_container');
  const escolaridadeErroSpan= radioContainer.querySelector('.erro');

  const selectEscolaridade= [...escolaridade].find(input=> input.checked);
  radioContainer.classList.add('invalid');
  radioContainer.classList.remove('valid');
  escolaridadeErroSpan.innerHTML=`${iconeErro} Selecione uma escolaridade`;

  if(selectEscolaridade){
    radioContainer.classList.add('valid');
    radioContainer.classList.remove('invalid');
    escolaridadeErroSpan.innerHTML= '';
    return;
  }
});

   

function isEmpty (value){
    return value === ''
}

function nameIsValid(value){
  const validador={
    isValid: true,
    errorMensagem: null
  };
  const min=3;

  if(isEmpty(value)) {
    validador.isValid= false;
    validador.errorMensagem='O campo é obrigatório';
    return validador;
    }

    if (value.length < min){
      validador.isValid= false;
      validador.errorMensagem=`Mínimo de ${min} caracteres`;
      return validador;
    }

    const regex=/^[A-Za-z\s\u00C0-\u00FF]+$/;

    if(!regex.test(value)){
      validador.isValid=false;
      validador.errorMensagem='O campo deve conter apenas letras!'
      return validador;
    }

    return validador
}

function rgIsValid(value){
    const validador={
      isValid: true,
      errorMensagem: null
    }

    if(isEmpty(value)){
      validador.isValid= false;
      validador.errorMensagem='O rg é obrigatório';
      return validador
    }

    const regex= /^(\d{1,2}\.?)(\d{3}\.?)(\d{3})(\-?[0-9Xx]{1})$/;

    if(!regex.test(value)){
      validador.isValid=false;
      validador.errorMensagem='O campo deve conter apenas números e pontos!'
      return validador;
    }
   
    return validador
}

function cpfIsValid(value){
  const validador={
    isValid: true,
    errorMensagem: null
  }

  if(isEmpty(value)){
    validador.isValid= false;
    validador.errorMensagem='O cpf é obrigatório';
    return validador
  }

  const regex=/^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;

  if(!regex.test(value)){
    validador.isValid=false;
    validador.errorMensagem='O campo deve conter apenas números, pontos e traços!'
    return validador;
  }
  return validador
}


function emailIsValid(value){
      const validador={
        isValid: true,
        errorMensagem: null
      }

      if(isEmpty(value)){
        validador.isValid= false;
        validador.errorMensagem= 'O e-mail é obrigatório';
        return validador;
      }

      const regex = new RegExp("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$");
      if(!regex.test(value)){
        validador.isValid= false;
        validador.errorMensagem='Email inválido';
        return validador
      }
      return validador
 }

 function telefoneIsValid(value){
  const validador={
    isValid: true,
    errorMensagem: null
  }

  const regex= /^[0-9()\\-]+$/;
  
      if(!regex.test(value)){
        validador.isValid=false;
        validador.errorMensagem='O campo deve conter apenas números, () e "-" '
        return validador;
      }
  return validador
}

function isSelected(value) {
  const validador = {
    isValid: true,
    errorMensagem: null
  };

  if (value === "") {
    validador.isValid = false;
    validador.errorMensagem = "Selecione uma opção";
  }

  return validador;
}

function cepIsValid(value){
  const validador = {
    isValid: true,
    errorMensagem: null
  };

  const regex = /^\d{5}-\d{3}$/;

  if (!regex.test(value)) {
    validador.isValid = false;
    validador.errorMensagem = 'O campo deve conter apenas números e "-" ';
  }
  return validador;
}

function anoConclusao(value){
  const validador = {
    isValid: true,
    errorMensagem: null
  };
  
  if(isEmpty(value)){
    validador.isValid= false;
    validador.errorMensagem='A data é obrigatória';
    return validador
  }

  const year= new  Date(value).getFullYear();
  if(year< 1920 || year > new Date().getFullYear()){
    validador.isValid= false;
    validador.errorMensagem= 'Data Inválida';
    return validador
  }
  return validador

}

function enderecoIsValid(value){
  const validador = {
    isValid: true,
    errorMensagem: null
  };
  
  if(isEmpty(value)){
    validador.isValid= false;
    validador.errorMensagem='O endereço é obrigatório';
    return validador
  }
  return validador
}

