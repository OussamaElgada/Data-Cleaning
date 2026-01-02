package com.dataclean.backend.services;

import com.dataclean.backend.entity.DatabaseConnection;
import org.springframework.stereotype.Service;

import java.sql.Connection;
import java.sql.DriverManager;

@Service
public class DynamicDBService {

    public Connection connect(DatabaseConnection db) throws Exception {

        String url = switch (db.getDbType()) {
            case "MYSQL" ->
                    "jdbc:mysql://" + db.getHost() + ":" + db.getPort() + "/" + db.getDbName();
            case "POSTGRES" ->
                    "jdbc:postgresql://" + db.getHost() + ":" + db.getPort() + "/" + db.getDbName();
            case "SQLSERVER" ->
                    "jdbc:sqlserver://" + db.getHost() + ":" + db.getPort() +
                            ";databaseName=" + db.getDbName();
            case "ORACLE" ->
                    "jdbc:oracle:thin:@" + db.getHost() + ":" + db.getPort() + ":" + db.getDbName();
            default -> throw new RuntimeException("Unsupported DB");
        };

        return DriverManager.getConnection(
                url,
                db.getUsername(),
                db.getPassword()
        );
    }
}

