
const validateEnv = () => {
    const requiredVariables = [
        'PORT',
        'CLIENT_URL',
        'MONGODB_URI',
    ]

    const missingVariables = requiredVariables.filter(
        (variable) => !process.env[variable]
    )

    if (missingVariables.length > 0) {
        throw new Error(
            `Missing environment variables: ${missingVariables.join(', ')}`
        )
    }

    console.log('Environment variables validated successfully')
}

export default validateEnv
