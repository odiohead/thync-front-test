export const successLogout = async function(response, obj) {

    GBL.ACCOUNT.SET(null);
    await process.afterLogout();
    process.reset();
    Seers.Loader.goMove("seers", "login");

}