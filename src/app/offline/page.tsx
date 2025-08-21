import MetaData from "@/hooks/useMetaData";
import ProtectedRoute from "@/layout/ProtectedRoute";

const Offline = () => {
    return (
        <ProtectedRoute>
            <MetaData pageTitle="Offline">
                <div className="rock-dashboard-bg">
                    <div className="page-wrapper">
                        <div className="offline-container">
                            <h1>{`You're offline`}</h1>
                            <p>Please check your internet connection.</p>
                        </div>
                    </div>
                </div>
            </MetaData>
        </ProtectedRoute>
    );
};

export default Offline;