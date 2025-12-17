var wms_layers = [];


        var lyr_DarkMatter_0 = new ol.layer.Tile({
            'title': 'Dark Matter',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'
            })
        });
var format_Admistrasi_padang_1 = new ol.format.GeoJSON();
var features_Admistrasi_padang_1 = format_Admistrasi_padang_1.readFeatures(json_Admistrasi_padang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Admistrasi_padang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Admistrasi_padang_1.addFeatures(features_Admistrasi_padang_1);
var lyr_Admistrasi_padang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Admistrasi_padang_1, 
                style: style_Admistrasi_padang_1,
                popuplayertitle: 'Admistrasi_padang',
                interactive: false,
                title: '<img src="styles/legend/Admistrasi_padang_1.png" /> Admistrasi_padang'
            });
var format_keterjangkauan_2 = new ol.format.GeoJSON();
var features_keterjangkauan_2 = format_keterjangkauan_2.readFeatures(json_keterjangkauan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_keterjangkauan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_keterjangkauan_2.addFeatures(features_keterjangkauan_2);
var lyr_keterjangkauan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_keterjangkauan_2, 
                style: style_keterjangkauan_2,
                popuplayertitle: 'keterjangkauan',
                interactive: false,
    title: 'keterjangkauan<br />\
    <img src="styles/legend/keterjangkauan_2_0.png" /> Cukup dekat<br />\
    <img src="styles/legend/keterjangkauan_2_1.png" /> Masih terjangkau<br />\
    <img src="styles/legend/keterjangkauan_2_2.png" /> Sangat dekat<br />' });
var format_baffer_spatial_joinshp_3 = new ol.format.GeoJSON();
var features_baffer_spatial_joinshp_3 = format_baffer_spatial_joinshp_3.readFeatures(json_baffer_spatial_joinshp_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_baffer_spatial_joinshp_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_baffer_spatial_joinshp_3.addFeatures(features_baffer_spatial_joinshp_3);
var lyr_baffer_spatial_joinshp_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_baffer_spatial_joinshp_3, 
                style: style_baffer_spatial_joinshp_3,
                popuplayertitle: 'baffer_spatial_joinshp',
                interactive: true,
    title: 'baffer_spatial_joinshp<br />\
    <img src="styles/legend/baffer_spatial_joinshp_3_0.png" /> 100.00000000000<br />\
    <img src="styles/legend/baffer_spatial_joinshp_3_1.png" /> 250.00000000000<br />\
    <img src="styles/legend/baffer_spatial_joinshp_3_2.png" /> 500.00000000000<br />' });
var format_jaringan_jalan_2_4 = new ol.format.GeoJSON();
var features_jaringan_jalan_2_4 = format_jaringan_jalan_2_4.readFeatures(json_jaringan_jalan_2_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jaringan_jalan_2_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jaringan_jalan_2_4.addFeatures(features_jaringan_jalan_2_4);
var lyr_jaringan_jalan_2_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jaringan_jalan_2_4, 
                style: style_jaringan_jalan_2_4,
                popuplayertitle: 'jaringan_jalan_2',
                interactive: true,
    title: 'jaringan_jalan_2<br />\
    <img src="styles/legend/jaringan_jalan_2_4_0.png" /> Jalan Arteri<br />\
    <img src="styles/legend/jaringan_jalan_2_4_1.png" /> Jalan Lain<br />\
    <img src="styles/legend/jaringan_jalan_2_4_2.png" /> Jalan Lokal<br />\
    <img src="styles/legend/jaringan_jalan_2_4_3.png" /> Jalan Setapak<br />' });
var format_tps_total_estimasi_shp_5 = new ol.format.GeoJSON();
var features_tps_total_estimasi_shp_5 = format_tps_total_estimasi_shp_5.readFeatures(json_tps_total_estimasi_shp_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tps_total_estimasi_shp_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tps_total_estimasi_shp_5.addFeatures(features_tps_total_estimasi_shp_5);
var lyr_tps_total_estimasi_shp_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tps_total_estimasi_shp_5, 
                style: style_tps_total_estimasi_shp_5,
                popuplayertitle: 'tps_total_estimasi_shp',
                interactive: true,
                title: '<img src="styles/legend/tps_total_estimasi_shp_5.png" /> tps_total_estimasi_shp'
            });
var format_TPS_jenis_6 = new ol.format.GeoJSON();
var features_TPS_jenis_6 = format_TPS_jenis_6.readFeatures(json_TPS_jenis_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TPS_jenis_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TPS_jenis_6.addFeatures(features_TPS_jenis_6);
var lyr_TPS_jenis_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TPS_jenis_6, 
                style: style_TPS_jenis_6,
                popuplayertitle: 'TPS_jenis',
                interactive: true,
    title: 'TPS_jenis<br />\
    <img src="styles/legend/TPS_jenis_6_0.png" /> PEMUKIMAN MASYARAKAT<br />\
    <img src="styles/legend/TPS_jenis_6_1.png" /> TERSEDIA JAM 16:00 - 05:00 WIB<br />\
    <img src="styles/legend/TPS_jenis_6_2.png" /> WAJIB RETRIBUSI<br />' });

lyr_DarkMatter_0.setVisible(true);lyr_Admistrasi_padang_1.setVisible(true);lyr_keterjangkauan_2.setVisible(true);lyr_baffer_spatial_joinshp_3.setVisible(true);lyr_jaringan_jalan_2_4.setVisible(true);lyr_tps_total_estimasi_shp_5.setVisible(true);lyr_TPS_jenis_6.setVisible(true);
var layersList = [lyr_DarkMatter_0,lyr_Admistrasi_padang_1,lyr_keterjangkauan_2,lyr_baffer_spatial_joinshp_3,lyr_jaringan_jalan_2_4,lyr_tps_total_estimasi_shp_5,lyr_TPS_jenis_6];
lyr_Admistrasi_padang_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_keterjangkauan_2.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Luas': 'Luas', 'Total_Est': 'Total_Est', 'Name': 'Name', 'F12': 'F12', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'NO': 'NO', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'STATUS', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', 'BUFF_DIST': 'BUFF_DIST', 'ORIG_FID': 'ORIG_FID', 'Shape_Area': 'Shape_Area', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Ar_1': 'Shape_Ar_1', 'keterjangk': 'keterjangk', });
lyr_baffer_spatial_joinshp_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'Name': 'Name', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'STATUS', 'BUFF_DIST': 'BUFF_DIST', 'OBJECTID_1': 'OBJECTID_1', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'Luas': 'Luas', 'Total_Est': 'Total_Est', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Ar_1': 'Shape_Ar_1', });
lyr_jaringan_jalan_2_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_tps_total_estimasi_shp_5.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'Name': 'Name', 'descriptio': 'descriptio', 'F12': 'F12', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'NO': 'NO', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'STATUS', 'gx_media_l': 'gx_media_l', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Luas': 'Luas', 'Total_Est': 'Total_Est', });
lyr_TPS_jenis_6.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'STATUS', });
lyr_Admistrasi_padang_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_keterjangkauan_2.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'Join_Count': 'TextEdit', 'TARGET_FID': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Luas': 'TextEdit', 'Total_Est': 'TextEdit', 'Name': 'TextEdit', 'F12': 'TextEdit', 'LATTITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'KECAMATAN': 'TextEdit', 'NO': 'TextEdit', 'TITIK_PENE': 'TextEdit', 'JUMLAH_KON': 'TextEdit', 'KETERANGAN': 'TextEdit', 'STATUS': 'TextEdit', 'JUMLAH_K_1': 'TextEdit', 'TITIK_PE_1': 'TextEdit', 'BUFF_DIST': 'TextEdit', 'ORIG_FID': 'TextEdit', 'Shape_Area': 'TextEdit', 'Shape_Le_2': 'TextEdit', 'Shape_Ar_1': 'TextEdit', 'keterjangk': 'TextEdit', });
lyr_baffer_spatial_joinshp_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'Join_Count': 'TextEdit', 'TARGET_FID': 'TextEdit', 'Name': 'TextEdit', 'LATTITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'KECAMATAN': 'TextEdit', 'TITIK_PENE': 'TextEdit', 'JUMLAH_KON': 'TextEdit', 'KETERANGAN': 'TextEdit', 'STATUS': 'TextEdit', 'BUFF_DIST': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'Luas': 'TextEdit', 'Total_Est': 'TextEdit', 'Shape_Le_2': 'TextEdit', 'Shape_Ar_1': 'TextEdit', });
lyr_jaringan_jalan_2_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', });
lyr_tps_total_estimasi_shp_5.set('fieldImages', {'OBJECTID_1': '', 'Join_Count': '', 'TARGET_FID': '', 'Name': '', 'descriptio': '', 'F12': '', 'LATTITUDE': '', 'LONGITUDE': '', 'KECAMATAN': '', 'NO': '', 'TITIK_PENE': '', 'JUMLAH_KON': '', 'KETERANGAN': '', 'STATUS': '', 'gx_media_l': '', 'JUMLAH_K_1': '', 'TITIK_PE_1': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'SHAPE_Leng': '', 'Shape_Le_1': '', 'Luas': '', 'Total_Est': '', });
lyr_TPS_jenis_6.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'LATTITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'KECAMATAN': 'TextEdit', 'TITIK_PENE': 'TextEdit', 'JUMLAH_KON': 'TextEdit', 'KETERANGAN': 'TextEdit', 'STATUS': 'TextEdit', });
lyr_Admistrasi_padang_1.set('fieldLabels', {'OBJECTID': 'no label', 'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_keterjangkauan_2.set('fieldLabels', {'OBJECTID_1': 'no label', 'Join_Count': 'no label', 'TARGET_FID': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Luas': 'no label', 'Total_Est': 'no label', 'Name': 'no label', 'F12': 'no label', 'LATTITUDE': 'no label', 'LONGITUDE': 'no label', 'KECAMATAN': 'no label', 'NO': 'no label', 'TITIK_PENE': 'no label', 'JUMLAH_KON': 'no label', 'KETERANGAN': 'no label', 'STATUS': 'no label', 'JUMLAH_K_1': 'no label', 'TITIK_PE_1': 'no label', 'BUFF_DIST': 'no label', 'ORIG_FID': 'no label', 'Shape_Area': 'no label', 'Shape_Le_2': 'no label', 'Shape_Ar_1': 'no label', 'keterjangk': 'no label', });
lyr_baffer_spatial_joinshp_3.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Join_Count': 'inline label - always visible', 'TARGET_FID': 'inline label - always visible', 'Name': 'inline label - always visible', 'LATTITUDE': 'inline label - always visible', 'LONGITUDE': 'inline label - always visible', 'KECAMATAN': 'inline label - always visible', 'TITIK_PENE': 'inline label - always visible', 'JUMLAH_KON': 'inline label - always visible', 'KETERANGAN': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'BUFF_DIST': 'inline label - always visible', 'OBJECTID_1': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'Luas': 'inline label - always visible', 'Total_Est': 'inline label - always visible', 'Shape_Le_2': 'inline label - always visible', 'Shape_Ar_1': 'inline label - always visible', });
lyr_jaringan_jalan_2_4.set('fieldLabels', {'OBJECTID': 'no label', 'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', });
lyr_tps_total_estimasi_shp_5.set('fieldLabels', {'OBJECTID_1': 'no label', 'Join_Count': 'no label', 'TARGET_FID': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'F12': 'no label', 'LATTITUDE': 'no label', 'LONGITUDE': 'no label', 'KECAMATAN': 'no label', 'NO': 'no label', 'TITIK_PENE': 'no label', 'JUMLAH_KON': 'no label', 'KETERANGAN': 'no label', 'STATUS': 'no label', 'gx_media_l': 'no label', 'JUMLAH_K_1': 'no label', 'TITIK_PE_1': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Luas': 'no label', 'Total_Est': 'no label', });
lyr_TPS_jenis_6.set('fieldLabels', {'Name': 'header label - visible with data', 'descriptio': 'no label', 'LATTITUDE': 'no label', 'LONGITUDE': 'no label', 'KECAMATAN': 'no label', 'TITIK_PENE': 'no label', 'JUMLAH_KON': 'no label', 'KETERANGAN': 'no label', 'STATUS': 'no label', });
lyr_TPS_jenis_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});