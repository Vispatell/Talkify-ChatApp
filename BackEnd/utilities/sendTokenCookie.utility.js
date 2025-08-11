const sendTokenCookie = (res, token) => {
  const cookieExpiresInDays = Number(process.env.COOKIE_EXPIRES) || 7;

  res.cookie("token", token, {
    expires: new Date(Date.now() + cookieExpiresInDays * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
  });
};

module.exports = sendTokenCookie;
