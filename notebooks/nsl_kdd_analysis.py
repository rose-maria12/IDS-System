import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import os

# Define column names (NSL-KDD doesn't have headers)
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

def analyze_dataset(file_path, output_dir):
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
        
    print(f"Loading dataset from {file_path}...")
    df = pd.read_csv(file_path, names=columns, header=None)
    
    # 1. Basic Info
    print("\n--- Dataset Summary ---")
    print(f"Shape: {df.shape}")
    print(df.info())
    
    # 2. Missing Values
    print("\n--- Missing Values ---")
    print(df.isnull().sum().sum())
    
    # 3. Attack Categories Mapping
    # NSL-KDD labels are specific attacks; we need to map them to 5 main classes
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
    
    df['attack_category'] = df['label'].map(attack_map)
    
    # 4. Class Distribution
    print("\n--- Class Distribution ---")
    dist = df['attack_category'].value_counts()
    print(dist)
    
    # 5. Visualizations
    plt.figure(figsize=(10, 6))
    sns.countplot(x='attack_category', data=df, palette='viridis')
    plt.title('Distribution of Attack Categories')
    plt.savefig(os.path.join(output_dir, 'attack_distribution.png'))
    
    plt.figure(figsize=(12, 8))
    corr = df.select_dtypes(include=[np.number]).corr()
    sns.heatmap(corr, cmap='coolwarm', annot=False)
    plt.title('Feature Correlation Heatmap')
    plt.savefig(os.path.join(output_dir, 'correlation_heatmap.png'))

    # Boxplots for src_bytes (highly skewed usually)
    plt.figure(figsize=(10, 6))
    sns.boxplot(x='attack_category', y='count', data=df)
    plt.title('Boxplot of "count" feature by Attack Category')
    plt.savefig(os.path.join(output_dir, 'boxplot_count.png'))

    print(f"\nAnalysis complete. Visualizations saved to {output_dir}")

if __name__ == "__main__":
    analyze_dataset('data/KDDTrain.csv', 'artifacts/phase2_analysis')
