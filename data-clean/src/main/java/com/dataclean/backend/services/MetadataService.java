package com.dataclean.backend.services;

import org.springframework.stereotype.Service;

import java.sql.Connection;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class MetadataService {

    public List<String> getTables(Connection conn) throws Exception {
        List<String> tables = new ArrayList<>();
        ResultSet rs = conn.getMetaData().getTables(null, null, "%", new String[]{"TABLE"});
        while (rs.next()) {
            tables.add(rs.getString("TABLE_NAME"));
        }
        return tables;
    }

    public List<Map<String, String>> getColumns(Connection conn, String table) throws Exception {
        List<Map<String, String>> cols = new ArrayList<>();
        ResultSet rs = conn.getMetaData().getColumns(null, null, table, null);

        while (rs.next()) {
            Map<String, String> col = new HashMap<>();
            col.put("name", rs.getString("COLUMN_NAME"));
            col.put("type", rs.getString("TYPE_NAME"));
            cols.add(col);
        }
        return cols;
    }


}

