import IssuesForm from "./formContext/userIssue.jsx";
import SidebarProvider from "./sidebarProvider.jsx";
import UserProvider from "./userProvider.jsx";
function Providers({ children }) {
    return (

        <UserProvider>
            <IssuesForm>
                <SidebarProvider>
                    {children}
                </SidebarProvider>
            </IssuesForm>
        </UserProvider>

    )
}
export default Providers;