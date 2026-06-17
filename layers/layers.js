var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BANGUNANRUMAH_1 = new ol.format.GeoJSON();
var features_BANGUNANRUMAH_1 = format_BANGUNANRUMAH_1.readFeatures(json_BANGUNANRUMAH_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BANGUNANRUMAH_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BANGUNANRUMAH_1.addFeatures(features_BANGUNANRUMAH_1);
var lyr_BANGUNANRUMAH_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BANGUNANRUMAH_1, 
                style: style_BANGUNANRUMAH_1,
                popuplayertitle: 'BANGUNAN RUMAH',
                interactive: true,
    title: 'BANGUNAN RUMAH<br />\
    <img src="styles/legend/BANGUNANRUMAH_1_0.png" /> DOMESTIK<br />\
    <img src="styles/legend/BANGUNANRUMAH_1_1.png" /> NON DOMESTIK<br />\
    <img src="styles/legend/BANGUNANRUMAH_1_2.png" /> <br />' });
var format_JARINGANPIPA2_2 = new ol.format.GeoJSON();
var features_JARINGANPIPA2_2 = format_JARINGANPIPA2_2.readFeatures(json_JARINGANPIPA2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANPIPA2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANPIPA2_2.addFeatures(features_JARINGANPIPA2_2);
var lyr_JARINGANPIPA2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANPIPA2_2, 
                style: style_JARINGANPIPA2_2,
                popuplayertitle: 'JARINGAN PIPA 2',
                interactive: true,
    title: 'JARINGAN PIPA 2<br />\
    <img src="styles/legend/JARINGANPIPA2_2_0.png" /> GI<br />\
    <img src="styles/legend/JARINGANPIPA2_2_1.png" /> HDPE<br />\
    <img src="styles/legend/JARINGANPIPA2_2_2.png" /> PVC<br />\
    <img src="styles/legend/JARINGANPIPA2_2_3.png" /> <br />' });
var format_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3 = new ol.format.GeoJSON();
var features_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3 = format_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.readFeatures(json_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.addFeatures(features_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3);
var lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3, 
                style: style_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3,
                popuplayertitle: 'TUGAS SURVEI KONDISI WATER METER PELANGGAN PDAM DI PERUMAHAN DUKU 2026-06-17',
                interactive: true,
                title: '<img src="styles/legend/TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.png" /> TUGAS SURVEI KONDISI WATER METER PELANGGAN PDAM DI PERUMAHAN DUKU 2026-06-17'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_BANGUNANRUMAH_1.setVisible(true);lyr_JARINGANPIPA2_2.setVisible(true);lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_BANGUNANRUMAH_1,lyr_JARINGANPIPA2_2,lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3];
lyr_BANGUNANRUMAH_1.set('fieldAliases', {'id': 'id', 'namapelang': 'namapelang', 'GOL': 'GOL', 'ATATUS': 'ATATUS', });
lyr_JARINGANPIPA2_2.set('fieldAliases', {'id': 'id', 'DIAMETER': 'DIAMETER', 'JENIS': 'JENIS', 'TGLPASANG': 'TGLPASANG', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.set('fieldAliases', {'Deployment': 'Deployment', 'Enumerator': 'Enumerator', 'Status': 'Status', 'Response Code': 'Response Code', 'Drafted On': 'Drafted On', 'Submitted On': 'Submitted On', 'Draft Name': 'Draft Name', 'Last Modified On': 'Last Modified On', 'Last Modified By': 'Last Modified By', 'Approval Level': 'Approval Level', 'Rejection message': 'Rejection message', 'Number of Rejections': 'Number of Rejections', 'Number of Edits': 'Number of Edits', 'IP Address': 'IP Address', 'Nama Surveyor': 'Nama Surveyor', 'Kelas': 'Kelas', 'Kelompok': 'Kelompok', 'Nama Pelanggan': 'Nama Pelanggan', 'ID Pelanggan': 'ID Pelanggan', 'Alamat': 'Alamat', 'Merek Water Meter': 'Merek Water Meter', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify', 'Kondisi Water Meter': 'Kondisi Water Meter', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify', 'Angka Stan Water Meter': 'Angka Stan Water Meter', 'Foto Water Meter Jarak Dekat': 'Foto Water Meter Jarak Dekat', 'Foto Water Meter Jarak jauh': 'Foto Water Meter Jarak jauh', 'Foto Rumah Pelanggan': 'Foto Rumah Pelanggan', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': 'Titik Koordinat Water Meter / Rumah Pelanggan (method)', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)', 'Catatan': 'Catatan', });
lyr_BANGUNANRUMAH_1.set('fieldImages', {'id': 'TextEdit', 'namapelang': 'TextEdit', 'GOL': 'ValueMap', 'ATATUS': 'ValueMap', });
lyr_JARINGANPIPA2_2.set('fieldImages', {'id': 'TextEdit', 'DIAMETER': 'TextEdit', 'JENIS': 'ValueMap', 'TGLPASANG': 'DateTime', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.set('fieldImages', {'Deployment': 'TextEdit', 'Enumerator': 'TextEdit', 'Status': 'TextEdit', 'Response Code': 'TextEdit', 'Drafted On': 'DateTime', 'Submitted On': 'DateTime', 'Draft Name': 'TextEdit', 'Last Modified On': 'DateTime', 'Last Modified By': 'TextEdit', 'Approval Level': 'TextEdit', 'Rejection message': 'TextEdit', 'Number of Rejections': 'CheckBox', 'Number of Edits': 'CheckBox', 'IP Address': 'TextEdit', 'Nama Surveyor': 'TextEdit', 'Kelas': 'TextEdit', 'Kelompok': 'Range', 'Nama Pelanggan': 'TextEdit', 'ID Pelanggan': 'TextEdit', 'Alamat': 'TextEdit', 'Merek Water Meter': 'TextEdit', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'TextEdit', 'Kondisi Water Meter': 'TextEdit', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'TextEdit', 'Angka Stan Water Meter': 'TextEdit', 'Foto Water Meter Jarak Dekat': 'TextEdit', 'Foto Water Meter Jarak jauh': 'TextEdit', 'Foto Rumah Pelanggan': 'TextEdit', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': 'TextEdit', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': 'TextEdit', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': 'TextEdit', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': 'TextEdit', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': 'TextEdit', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': 'TextEdit', 'Catatan': 'TextEdit', });
lyr_BANGUNANRUMAH_1.set('fieldLabels', {'id': 'no label', 'namapelang': 'no label', 'GOL': 'no label', 'ATATUS': 'no label', });
lyr_JARINGANPIPA2_2.set('fieldLabels', {'id': 'no label', 'DIAMETER': 'no label', 'JENIS': 'no label', 'TGLPASANG': 'no label', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.set('fieldLabels', {'Deployment': 'no label', 'Enumerator': 'no label', 'Status': 'no label', 'Response Code': 'no label', 'Drafted On': 'no label', 'Submitted On': 'no label', 'Draft Name': 'no label', 'Last Modified On': 'no label', 'Last Modified By': 'no label', 'Approval Level': 'no label', 'Rejection message': 'no label', 'Number of Rejections': 'no label', 'Number of Edits': 'no label', 'IP Address': 'no label', 'Nama Surveyor': 'no label', 'Kelas': 'no label', 'Kelompok': 'no label', 'Nama Pelanggan': 'no label', 'ID Pelanggan': 'no label', 'Alamat': 'no label', 'Merek Water Meter': 'no label', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'no label', 'Kondisi Water Meter': 'no label', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'no label', 'Angka Stan Water Meter': 'no label', 'Foto Water Meter Jarak Dekat': 'no label', 'Foto Water Meter Jarak jauh': 'no label', 'Foto Rumah Pelanggan': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': 'no label', 'Catatan': 'no label', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});