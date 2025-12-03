window.onload = function() {

    let btnSend = document.getElementById("btnSendProduct");

    btnSend.onclick = function(event) {
        event.preventDefault();

        let nameField = document.getElementById("prodName");
        let phoneField = document.getElementById("prodPhone");
        let quantityField = document.getElementById("prodQuantity");
        let payMethodField = document.getElementById("payMethod");
        
        let isValid = true;

        let nameRegex = /^[a-zA-Zа-яА-Я\s]{2,15}$/; 
        let errorName = document.getElementById("errorName");
        
        if (nameRegex.test(nameField.value)) {
            nameField.style.borderColor = "green"; 
            errorName.innerHTML = "";
        } else {
            nameField.style.borderColor = "red";
            errorName.innerHTML = "Введите имя (2-15 букв)";
            isValid = false;
        }

        let phoneRegex = /^\d{3}-\d{3}-\d{3}$/;
        let errorPhone = document.getElementById("errorPhone");

        if (phoneRegex.test(phoneField.value)) {
            phoneField.style.borderColor = "green";
            errorPhone.innerHTML = "";
        } else {
            phoneField.style.borderColor = "red";
            errorPhone.innerHTML = "Формат: 123-456-789";
            isValid = false;
        }

        let errorQuantity = document.getElementById("errorQuantity");
        if (quantityField.value > 0) {
            quantityField.style.borderColor = "green";
            errorQuantity.innerHTML = "";
        } else {
            quantityField.style.borderColor = "red";
            errorQuantity.innerHTML = "Укажите количество";
            isValid = false;
        }

        let errorPay = document.getElementById("errorPay");
        if (payMethodField.value !== "") {
            payMethodField.style.borderColor = "green";
            errorPay.innerHTML = "";
        } else {
            payMethodField.style.borderColor = "red";
            errorPay.innerHTML = "Выберите способ оплаты";
            isValid = false;
        }

        if (isValid === true) {
            let resultDiv = document.getElementById("resultOutput");
            
            let resultText = "Спасибо, " + nameField.value + "! ";
            resultText += "Ваш заказ на " + quantityField.value + " шт. принят. ";
            resultText += "Оплата: " + payMethodField.value + ".";
            
            resultDiv.style.color = "green";
            resultDiv.innerHTML = resultText;
            
            alert("Заказ успешно оформлен!\n" + resultText);
        } else {
            document.getElementById("resultOutput").innerHTML = "";
        }
    };

    btnSend.onmouseover = function() {
        this.style.backgroundColor = "#28a745";
        this.innerHTML = "Готовы отправить?";
    };

    btnSend.onmouseout = function() {
        this.style.backgroundColor = "#ff5722";
        this.innerHTML = "Оформить заказ";
    };

    let title = document.getElementById("orderTitle");
    
    title.onclick = function() {
        this.style.color = "#4397ed";
        this.style.transform = "scale(1.1)";

        setTimeout(function() {
            title.style.color = "black";
            title.style.transform = "scale(1)";
        }, 1000);
    };
};