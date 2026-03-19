# language: es
Característica: Flujo de compras y validación de usuarios en Sauce Demo

  Como un cliente de Sauce Demo
  Quiero poder iniciar sesión, agregar productos al carrito y completar una compra
  Para poder adquirir los productos que necesito

  Escenario: El usuario no puede iniciar sesión con credenciales bloqueadas
    Dado que el usuario navega a la página de inicio de sesión
    Cuando ingresa el usuario "locked_out_user" y la contraseña "secret_sauce"
    Entonces debería ver un mensaje de error indicando que el usuario está bloqueado

  Escenario: El usuario puede completar una compra exitosamente
    Dado que el usuario navega a la página de inicio de sesión
    Cuando ingresa el usuario "standard_user" y la contraseña "secret_sauce"
    Entonces debería acceder a la página de inventario
    Cuando agrega el primer producto al carrito
    Y navega al carrito de compras
    Entonces debería ver el producto en el carrito
    Cuando procede al checkout con los datos "Juan", "Perez", "12345"
    Y finaliza la orden
    Entonces debería ver el mensaje de confirmación "Thank you for your order!"