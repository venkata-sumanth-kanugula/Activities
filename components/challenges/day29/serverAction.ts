"use server";
interface IUserDetails {
    fullName: string;
    email: string;
    phoneNumber: string | number;
    age: string | number;
    dob: string;
    gender: string;
}

export async function ValidateFields(userDetails: IUserDetails) {
    try {
        let regExp = {
            email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            phone: /^[6-9]\d{9}$/,
        }

        const isAllFieldsExists = userDetails ? Object.values(userDetails).every((each) => !["", null, undefined].includes(each)) : false;
        if (!isAllFieldsExists) {
            return { isError: true, message: "Please fill all the fields" }
        }

        let validatedResult: { field: string, message: string }[] = [];
        Object.entries(userDetails).forEach(([key, value]) => {
            switch (key) {
                case "email": if (!regExp.email.test(value)) {
                    validatedResult.push({
                        field: key, message: `Please enter valid Email ID `
                    })
                } break;
                case "phoneNumber": if (!regExp.phone.test(value)) {
                    validatedResult.push({
                        field: key, message: `Please enter valid Phone Number`
                    })
                } break;
                case "age": if (parseInt(value) == 0) {
                    validatedResult.push({
                        field: key, message: `Please enter valid Age`
                    })
                } break;
                default: if (!value?.toString()?.trim()?.length) {
                    validatedResult.push({
                        field: key, message: `Please enter ${key}`
                    })
                } break;
            }

        })
        if (!!validatedResult?.length) {
            return { isError: true, message: validatedResult[0].message }
        }
        return { isError: false, message: "Validated Successfully" }

    } catch (error) {
        return { isError: true, message: "Please fill all the fields", userDetails }
    }
}