import {
    IonButton,
    IonContent,
    IonHeader,
    IonIcon,
    IonItem,
    IonList,
    IonLoading,
    IonPage,
    IonTitle,
    IonToolbar,
} from "@ionic/react";
import {reloadOutline} from "ionicons/icons";
import {useState} from "react";

export default function Api() {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    function fetchUsers() {
        setLoading(true);
        fetch("https://dummyjson.com/users")
            .then(response => response.json())
            .then(data => {
                setUsers(data.users); // ✅ on prend bien le tableau
                setLoading(false);    // ✅ on arrête le loading au bon moment
            })
            .catch(() => setLoading(false)); // ✅ en cas d'erreur
    }

    function reload() {
        window.location.reload();
    }

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Salut la terre </IonTitle>
                    <IonButton onClick={reload} slot="end" shape="round">
                        <IonIcon slot="icon-only" icon={reloadOutline}></IonIcon>
                    </IonButton>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding ion-text-center">
                <IonButton onClick={fetchUsers}>Send</IonButton>

                {/* ✅ correction de IonLoading */}
                <IonLoading isOpen={loading} message="Loading ...." />

                {users.length > 0 &&
                    <IonList>
                        {users.map((user: any) => (
                            <IonItem key={user.id}> {user.firstName}</IonItem>
                        ))}
                    </IonList>
                }
            </IonContent>
        </IonPage>
    )
}
