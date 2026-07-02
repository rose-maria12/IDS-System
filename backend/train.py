import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import classification_report, confusion_matrix, accuracy_score, precision_score, recall_score, f1_score
import joblib
import os

# NSL-KDD Feature Names
columns = [
    'duration', 'protocol_type', 'service', 'flag', 'src_bytes', 'dst_bytes', 
    'land', 'wrong_fragment', 'urgent', 'hot', 'num_failed_logins', 'logged_in', 
    'num_compromised', 'root_shell', 'su_attempted', 'num_root', 'num_file_creations', 
    'num_shells', 'num_access_files', 'num_outbound_cmds', 'is_host_login', 
    'is_guest_login', 'count', 'srv_count', 'serror_rate', 'srv_serror_rate', 
    'rerror_rate', 'srv_rerror_rate', 'same_srv_rate', 'diff_srv_rate', 
    'srv_diff_host_rate', 'dst_host_count', 'dst_host_srv_count', 
    'dst_host_same_srv_rate', 'dst_host_diff_srv_rate', 'dst_host_same_src_port_rate', 
    'dst_host_srv_diff_host_rate', 'dst_host_serror_rate', 'dst_host_srv_serror_rate', 
    'dst_host_rerror_rate', 'dst_host_srv_rerror_rate', 'label', 'difficulty'
]

attack_map = {
    'normal': 'Normal',
    'back': 'DoS', 'land': 'DoS', 'neptune': 'DoS', 'pod': 'DoS', 'smurf': 'DoS', 
    'teardrop': 'DoS', 'mailbomb': 'DoS', 'apache2': 'DoS', 'processtable': 'DoS', 'udpstorm': 'DoS',
    'ipsweep': 'Probe', 'mscan': 'Probe', 'nmap': 'Probe', 'portsweep': 'Probe', 'saint': 'Probe', 'satan': 'Probe',
    'ftp_write': 'R2L', 'guess_passwd': 'R2L', 'imap': 'R2L', 'multihop': 'R2L', 'phf': 'R2L', 'spy': 'R2L', 
    'warezclient': 'R2L', 'warezmaster': 'R2L', 'sendmail': 'R2L', 'named': 'R2L', 'snmpgetattack': 'R2L', 
    'snmpguess': 'R2L', 'xlock': 'R2L', 'xsnoop': 'R2L', 'worm': 'R2L',
    'buffer_overflow': 'U2R', 'loadmodule': 'U2R', 'perl': 'U2R', 'rootkit': 'U2R', 'httptunnel': 'U2R', 
    'ps': 'U2R', 'sqlattack': 'U2R', 'xterm': 'U2R'
}

def load_and_preprocess(train_path, test_path):
    print("Loading data...")
    train_df = pd.read_csv(train_path, names=columns, header=None)
    test_df = pd.read_csv(test_path, names=columns, header=None)
    
    # Map labels
    train_df['attack_class'] = train_df['label'].map(attack_map).fillna('Other')
    test_df['attack_class'] = test_df['label'].map(attack_map).fillna('Other')
    
    # Drop rows with 'Other' (should be minimal in NSL-KDD if mapping is complete)
    train_df = train_df[train_df['attack_class'] != 'Other']
    test_df = test_df[test_df['attack_class'] != 'Other']
    
    # Features and Labels
    X_train = train_df.drop(['label', 'difficulty', 'attack_class'], axis=1)
    y_train = train_df['attack_class']
    X_test = test_df.drop(['label', 'difficulty', 'attack_class'], axis=1)
    y_test = test_df['attack_class']
    
    return X_train, y_train, X_test, y_test

def train_models(X_train, y_train, X_test, y_test):
    categorical_features = ['protocol_type', 'service', 'flag']
    numeric_features = [col for col in X_train.columns if col not in categorical_features]
    
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numeric_features),
            ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features)
        ])
    
    models = {
        'Logistic Regression': LogisticRegression(max_iter=1000),
        'Decision Tree': DecisionTreeClassifier(),
        'Random Forest': RandomForestClassifier(n_estimators=100)
    }
    
    best_model = None
    best_f1 = 0
    results = []

    for name, model in models.items():
        print(f"\nTraining {name}...")
        clf = Pipeline(steps=[('preprocessor', preprocessor),
                              ('classifier', model)])
        clf.fit(X_train, y_train)
        
        y_pred = clf.predict(X_test)
        
        acc = accuracy_score(y_test, y_pred)
        f1 = f1_score(y_test, y_pred, average='weighted')
        
        results.append({
            'Model': name,
            'Accuracy': acc,
            'F1 Score': f1
        })
        
        print(f"{name} Results:")
        print(classification_report(y_test, y_pred))
        
        if f1 > best_f1:
            best_f1 = f1
            best_model = clf
            best_model_name = name

    print(f"\nBest Model: {best_model_name} with F1: {best_f1}")
    
    # Save the best model
    if not os.path.exists('models'):
        os.makedirs('models')
    joblib.dump(best_model, 'models/nids_best_model.joblib')
    print("Model saved to models/nids_best_model.joblib")
    
    return pd.DataFrame(results)

if __name__ == "__main__":
    X_train, y_train, X_test, y_test = load_and_preprocess('data/KDDTrain.csv', 'data/KDDTest.csv')
    comparison_table = train_models(X_train, y_train, X_test, y_test)
    print("\n--- Model Comparison ---")
    print(comparison_table)
