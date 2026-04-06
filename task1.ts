// MARK: 1. Создайте интерфейс IEmployee {name: string, salary: number, isManager: boolean } и объект QA: IEmployee

interface IEmployee {
    name: string,
    salary: number,
    isManager: boolean
}

const QA : IEmployee = {
    name: 'testName',
    salary: 100000,
    isManager: false
}

// MARK: 2. Создайте тип EmployeeKeys, который будет юнионом названий ключей IEmployee (использовать keyof)

type EmployeeKeys = keyof IEmployee

// MARK: 3. Создайте тип QaKeys, который будет содержать лишь ключи объекта QA(использовать keyof и typeof)

type QaKeys = keyof typeof QA

// MARK: 4. Создайте тип UserType из объекта QA (используйте typeof)

type UserType = typeof QA

// MARK: 5. Создайте тип, в котором все поля интерфейса IEmployee будут необязательными

type PartialEmployee = Partial<IEmployee>

// MARK: 6. Создайте тип, который будет содержать поля name и salary из интерфейса IEmployee

type EmployeeNameSalary = Pick<IEmployee, 'name' | 'salary'>

// MARK: 7. Создайте тип, который будет держать все поля из интерфейса IEmployee, кроме isManager

type EmployeeWithoutManager = Omit<IEmployee, 'IsManager'>

// MARK: 8. Создайте тип, который будет содержать все поля из интерфейса IEmployee и сделает их неизменяемыми (readonly)

type EmployeeReadOnly = Readonly<IEmployee>

// MARK: 9. Создайте объект с помощью Record, в ключах которого будут строки, а в значениях - ключи объекта QA (Используйте Record, keyof, typeof)

const QAKeyString: Record<string, keyof typeof QA> = {
    'firstStringKey': 'name',
    'secondStringKey': 'salary',
    'thirdStringKey': 'isManager'
}