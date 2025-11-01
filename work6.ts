// Задание 1:
// Определи интерфейс ApiResponse<T>, описывающий ответ от сервера:
// Обязательно сделай какие-то поля оциональными, и чтобы какие-то могли быть null
// Создай переменную response типа ApiResponse<User> (также потребуется создать user)
interface ApiResponse<T>{
    data: T;
    status:number;
    message: string; 
    error?: string;
    name?: string|null;
    part?: number;
}
interface user{
    name: string;
    user_status: string;
    id: number;
}
const response: ApiResponse<user>={
    data:{
        name:"Tanya",
        user_status: "student",
        id:134
    },
    status:48,
    message:"User is not teacher",
    error: "Admin's error",
    name: null
}
// Задание 2:
// Определи тип Product с полями:
// id: number
// title: string
// price: number 
// Определи тип DiscountedProduct, который расширял бы базовый продукт, добавляя поля связанные со скидками.

// Создай переменную item типа DiscountedProduct и присвой ей объект.
type Product = {
    id:number,
    title: string,
    price: number
}
type DiscountProduct = Product &{
    sale?: number,
    count?: string,
    issale: boolean
}
const item: DiscountProduct = {
    id:545,
    title: "iphone",
    price: 90000,
    sale: 10,
    count: "10%",
    issale: true
}
// Задание 3:
// Создай универсальную функцию

function wrap<T>(value: T)
{
    return  {value};
}