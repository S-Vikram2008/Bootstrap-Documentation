    let placeorder=document.getElementById('placeorder');
    let hiddenspinner=document.getElementById('hiddenspinner');
    let fullname=document.querySelector('#name');
    let email=document.querySelector('#email');
    let telphone=document.querySelector('#num');
    let qty=document.querySelector('#qty');
    let deliveryaddress=document.querySelector('#address');
    let selection=document.querySelector('#selection');
    let upi=document.querySelector('#upi');
    let cashondelivery=document.querySelector('#cashondelivery');
    let Terms=document.querySelector('#terms');

    // Error messages :
    let NameError=document.getElementById('NameError');
    let EmailError=document.getElementById('EmailError');
    let PhoneError=document.getElementById('PhoneError');
    let QuantityError= document.getElementById('QuantityError');
    let AddressError= document.getElementById('AddressError');
    let SelectionError=document.getElementById('SelectionError');
    let PaymentError=document.getElementById('PaymentError');
    let CheckError=document.getElementById('CheckError');


    placeorder.addEventListener('click',function(){
        let name=fullname.value.trim();
        let mail=email.value.trim();
        let phoneno=telphone.value.trim();
        let quantity=qty.value.trim();
        let address=deliveryaddress.value.trim();
        let selected=selection.value;
        let flag=true;

        if (name==''){
            fullname.classList.add('border-danger');
            NameError.removeAttribute('hidden');
            flag=false;
        }
        else{
            fullname.classList.remove('border-danger');
            NameError.setAttribute('hidden','');
        }
        if (mail=='' || !email.checkValidity()){
            email.classList.add('border-danger');
            EmailError.removeAttribute('hidden');
            flag=false;
        }
        else{
            email.classList.remove('border-danger');
            EmailError.setAttribute('hidden','');

        }
        if (phoneno=='' || phoneno.length!=10){
            telphone.classList.add('border-danger');
            PhoneError.removeAttribute('hidden');
            flag=false;
        }
        else{
            telphone.classList.remove('border-danger');
             PhoneError.setAttribute('hidden','');
        }
        if (quantity=='' || !Number.isInteger(Number(quantity)) || Number(quantity) <= 0){
            qty.classList.add('border-danger');
            QuantityError.removeAttribute('hidden');
            flag=false;
        }
        else{
            qty.classList.remove('border-danger');
            QuantityError.setAttribute('hidden','');
        }
        if (address==''){
            deliveryaddress.classList.add('border-danger');
            AddressError.removeAttribute('hidden');
            flag=false;
        }
        else{
            deliveryaddress.classList.remove('border-danger');
            AddressError.setAttribute('hidden','');
        }

        if (selected==''){
            selection.classList.add('border-danger');
            SelectionError.removeAttribute('hidden');
            flag=false;
        }

        else{
            selection.classList.remove('border-danger');
            SelectionError.setAttribute('hidden','');
        }

        if (!upi.checked && !cashondelivery.checked){
            upi.classList.add('border-danger');
            cashondelivery.classList.add('border-danger');
            PaymentError.removeAttribute('hidden');
            flag=false;
        }

        else{
            upi.classList.remove('border-danger');
            cashondelivery.classList.remove('border-danger');
            PaymentError.setAttribute('hidden','');
        }

        if (!Terms.checked){
            Terms.classList.add('border-danger');
            CheckError.removeAttribute('hidden');
            flag=false;
        }
        else{
            Terms.classList.remove('border-danger');
            CheckError.setAttribute('hidden','');
        }

        if (flag){
            hiddenspinner.removeAttribute('hidden');
            placeorder.classList.add('disabled');
        }
        
    })
