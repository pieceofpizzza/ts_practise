const enterprises = [
  {
    id: 1,
    name: "Предприятие 1",
    departments: [
      {
        id: 2,
        name: "Отдел тестирования",
        employees_count: 10,
      },
      {
        id: 3,
        name: "Отдел маркетинга",
        employees_count: 20,
      },
      {
        id: 4,
        name: "Администрация",
        employees_count: 15,
      },
    ],
  },
  {
    id: 5,
    name: "Предприятие 2",
    departments: [
      {
        id: 6,
        name: "Отдел разработки",
        employees_count: 50,
      },
      {
        id: 7,
        name: "Отдел маркетинга",
        employees_count: 20,
      },
      {
        id: 8,
        name: "Отдел охраны труда",
        employees_count: 5,
      },
    ],
  },
  {
    id: 9,
    name: "Предприятие 3",
    departments: [
      {
        id: 10,
        name: "Отдел аналитики",
        employees_count: 0,
      },
    ],
  },
];

// наводим порядок

type Department = {
    id: number,
    name: string,
    employees_count: number
}

type Enterprise = {
    id: number,
    name: string,
    departments: Department[]
}

// функция для подсчета сотрудников
function countEmployees(departments: Department[]) : number {
    return departments.reduce((sum, d)=> sum + d.employees_count, 0)
}

// функция для вывода инфо о сотрудниках
function employeesInfo(count : number): string {
    return count ===0? 'Нет сотрудников' : `${count} сотрудников`
}

// функция для финального вывода информации о предприятии и кол-ве сотрудников
function printFullInfo(data: Enterprise[]) {
    data.forEach((enterprise) => {
        const totalEmployee = countEmployees(enterprise.departments)
        console.log(`${enterprise.name} (${employeesInfo(totalEmployee)})`)
        enterprise.departments.forEach(d => {
            console.log(
                `- ${d.name} (${employeesInfo(d.employees_count)})`
            )
        })
    })
}

// printFullInfo(enterprises)

// функция для поиска предприятия 

function findEnterpriseByDepartment(
  query: number | string
): Enterprise | undefined {
  return enterprises.find((enterprise) => enterprise.departments.some(d => d.id === query || d.name === query))
}

// console.log(findEnterpriseByDepartment(4))

function getEnterpriseName(
  query: number | string
): string | undefined {
  const enterprise = findEnterpriseByDepartment(query)
  return enterprise?.name
}

// console.log(getEnterpriseName(4))
// console.log(getEnterpriseName("Отдел маркетинга"))
// console.log(getEnterpriseName("test"))

// добавление предприятия по названию

function addEnterprise (
  name: string
): void {
  const newEnterprise: Enterprise = {
    id: Date.now(),
    name,
    departments: []
  }
  enterprises.push(newEnterprise)
}

// addEnterprise("Название нового предприятия")
// printFullInfo(enterprises)

// добавление отдела в предприятие по названию и айди 

function addDepartment (
  enterpriseId: number,
  name: string
): void {
  const enterprise = enterprises.find(e => e.id === enterpriseId)
  if (!enterprise) return
  enterprise.departments.push({
    id: Date.now(),
    name,
    employees_count: 0
  })
}

// addDepartment(1, 'Название нового отдела')
// printFullInfo(enterprises)

//редактирование названия предприятия
function editEnterprise(
  id: number,
  newName: string
): void {
  const enterprise = enterprises.find(e => e.id === id)
  if (!enterprise) return
  enterprise.name = newName
}

// editEnterprise(1, 'Новое название предприятия')
// printFullInfo(enterprises)

//редактирование названия отдела
function editDepartment(
  id: number,
  newName: string
): void {
  enterprises.forEach((enterprise) => {
    const department = enterprise.departments.find(d => d.id === id)
    if (department) {
      department.name = newName
    }
  })
}

// editDepartment(7, 'Новое название отдела')
// printFullInfo(enterprises)

// удаление предприятия

function deleteEnterprise(id: number): void {
  const enterpriseIndex = (enterprises.findIndex(e => e.id === id))
  if (enterpriseIndex === -1) return
  enterprises.splice(enterpriseIndex, 1)
}

// deleteEnterprise(1)
// printFullInfo(enterprises)

//удаление отдела

function deleteDepartment(id: number): void {
  enterprises.forEach((enterprise) => {
    const index = enterprise.departments.findIndex((d) => d.id === id && d.employees_count === 0)
    if (index !== -1) {
      enterprise.departments.splice(index, 1)
    }
  })
}
// printFullInfo(enterprises)
// deleteDepartment(3)
// printFullInfo(enterprises)

//перенос сотрудников между отделами

function moveEmployees(
  idDepFrom: number,
  idDepTo: number
) : void {
  let fromDep: Department | undefined
  let toDep: Department | undefined
  enterprises.forEach((enterprise) => {
    enterprise.departments.forEach(d => {
      if (d.id === idDepFrom) {
        fromDep = d
      }
      if (d.id === idDepTo) {
        toDep = d
      }
    })
  })
  if (!fromDep || !toDep) return
  toDep.employees_count += fromDep.employees_count
  fromDep.employees_count = 0
}

moveEmployees(2, 3)
printFullInfo(enterprises)