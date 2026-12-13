const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/api/auth',
    maxAge: 7 * 24 * 60 * 60 * 1000,
}

const setRefreshCookie = (res, token) => {
    res.cookie('refreshToken', token, cookieOptions)
}

const clearRefreshCookie = (res) => {
    res.clearCookie('refreshToken', {
        ...cookieOptions,
        maxAge: undefined,
    })
}

module.exports = {
    setRefreshCookie,
    clearRefreshCookie,
}
