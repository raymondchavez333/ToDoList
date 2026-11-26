function createToDO(title, description, dueDate, priority) {

    const id = crypto.randomUUID();
    
    const getTitle = () => title;
    const getDescription = () => description;
    const getDueDate = () => dueDate;
    const getPriority = () => priority;
    let status = "unchecked";
    
    const getStatus = () => status;
    const setStatus = () => status === "unchecked" ? status = "checked" : status = "unchecked";
    const setPriority = (option) => priority = option;

    const getFullDetails = () => {
        return {title, description, dueDate, priority, status, id};
    };
    
    const getId = () => id;

    return {getTitle, getDescription, getDueDate, getPriority, getStatus, setStatus, setPriority, getFullDetails, getId};
}


export const ToDo = createToDO;